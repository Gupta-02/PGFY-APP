import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-09-30.clover',
});

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      );
    }

    const { listingId, checkInDate, duration } = await request.json();

    // Validate required fields
    if (!listingId || !checkInDate || !duration) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Get listing details
    const listing = await prisma.listing.findUnique({
      where: { id: listingId },
      include: { owner: true }
    });

    if (!listing) {
      return NextResponse.json(
        { success: false, message: 'Listing not found' },
        { status: 404 }
      );
    }

    if (!listing.available) {
      return NextResponse.json(
        { success: false, message: 'Listing is not available' },
        { status: 400 }
      );
    }

    // Calculate total amount
    const totalAmount = listing.price * duration;

    // Create booking record
    const booking = await prisma.booking.create({
      data: {
        listingId,
        userId: session.user.id,
        checkInDate: new Date(checkInDate),
        checkOutDate: new Date(new Date(checkInDate).getTime() + duration * 30 * 24 * 60 * 60 * 1000), // Approximate months
        duration,
        totalAmount,
        otaName: listing.otaName,
        status: 'PENDING',
      },
    });

    // Create Stripe payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(totalAmount * 100), // Convert to paisa
      currency: 'inr',
      metadata: {
        bookingId: booking.id,
        listingId,
        userId: session.user.id,
      },
    });

    // Create payment record
    await prisma.payment.create({
      data: {
        bookingId: booking.id,
        amount: totalAmount,
        stripePaymentId: paymentIntent.id,
        status: 'PENDING',
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        bookingId: booking.id,
        paymentIntent: {
          clientSecret: paymentIntent.client_secret,
          id: paymentIntent.id,
        },
        totalAmount,
        listing: {
          name: listing.name,
          location: listing.location,
        },
      },
      message: 'Booking initiated successfully'
    });
  } catch (error) {
    console.error('Booking error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}