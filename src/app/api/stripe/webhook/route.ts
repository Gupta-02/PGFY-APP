import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { prisma } from '@/lib/prisma';
import { sendBookingConfirmationEmail, sendPaymentFailureEmail, sendBookingConfirmationSMS } from '@/lib/notifications';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const headersList = await request.headers;
    const sig = headersList.get('stripe-signature')!;

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(body, sig, endpointSecret);
    } catch (err: unknown) {
      const error = err as Error;
      console.error(`Webhook signature verification failed.`, error.message);
      return NextResponse.json({ error: 'Webhook error' }, { status: 400 });
    }

    // Handle the event
    if (event) {
      switch (event.type) {
        case 'payment_intent.succeeded':
          const paymentIntent = event.data.object as Stripe.PaymentIntent;
          await handlePaymentSuccess(paymentIntent);
          break;
        case 'payment_intent.payment_failed':
          const failedPayment = event.data.object as Stripe.PaymentIntent;
          await handlePaymentFailure(failedPayment);
          break;
        default:
          console.log(`Unhandled event type ${event.type}`);
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

async function handlePaymentSuccess(paymentIntent: Stripe.PaymentIntent) {
  const bookingId = paymentIntent.metadata.bookingId;

  if (!bookingId) return;

  // Update payment status
  await prisma.payment.update({
    where: { bookingId },
    data: { status: 'SUCCEEDED' },
  });

  // Update booking status
  await prisma.booking.update({
    where: { id: bookingId },
    data: { status: 'CONFIRMED' },
  });

  // Get booking details for notification
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: {
      user: true,
      listing: {
        include: { owner: true }
      }
    },
  });

  if (booking) {
    // Create notifications
    await prisma.notification.create({
      data: {
        userId: booking.userId,
        type: 'BOOKING_CONFIRMED',
        title: 'Booking Confirmed',
        message: `Your booking for ${booking.listing.name} has been confirmed.`,
      },
    });

    await prisma.notification.create({
      data: {
        userId: booking.listing.ownerId,
        type: 'BOOKING_CONFIRMED',
        title: 'New Booking',
        message: `New booking received for ${booking.listing.name}.`,
      },
    });

    // Send email notifications
    await sendBookingConfirmationEmail(
      booking.user.email,
      booking.user.name || 'User',
      booking.listing.name,
      booking.id,
      booking.checkInDate,
      booking.totalAmount
    );

    // Send SMS notification if phone number available
    if (booking.user.phone) {
      await sendBookingConfirmationSMS(
        booking.user.phone,
        booking.listing.name,
        booking.id
      );
    }

    console.log('Payment successful, booking confirmed:', bookingId);
  }
}

async function handlePaymentFailure(paymentIntent: Stripe.PaymentIntent) {
  const bookingId = paymentIntent.metadata.bookingId;

  if (!bookingId) return;

  // Update payment status
  await prisma.payment.update({
    where: { bookingId },
    data: { status: 'FAILED' },
  });

  // Update booking status
  await prisma.booking.update({
    where: { id: bookingId },
    data: { status: 'CANCELLED' },
  });

  // Get booking details for notification
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: { user: true },
  });

  if (booking) {
    // Create notification
    await prisma.notification.create({
      data: {
        userId: booking.userId,
        type: 'PAYMENT_FAILED',
        title: 'Payment Failed',
        message: 'Your payment could not be processed. Please try again.',
      },
    });

    // Send email notification
    await sendPaymentFailureEmail(
      booking.user.email,
      booking.user.name || 'User',
      booking.id
    );

    console.log('Payment failed for booking:', bookingId);
  }
}