import nodemailer from 'nodemailer';

// Email configuration
const emailTransporter = nodemailer.createTransport({
  host: process.env.EMAIL_SERVER_HOST,
  port: parseInt(process.env.EMAIL_SERVER_PORT || '587'),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_SERVER_USER,
    pass: process.env.EMAIL_SERVER_PASSWORD,
  },
});

export async function sendEmail(to: string, subject: string, html: string) {
  try {
    const info = await emailTransporter.sendMail({
      from: process.env.EMAIL_FROM,
      to,
      subject,
      html,
    });
    console.log('Email sent:', info.messageId);
    return true;
  } catch (error) {
    console.error('Email send error:', error);
    return false;
  }
}

export async function sendBookingConfirmationEmail(
  to: string,
  userName: string,
  listingName: string,
  bookingId: string,
  checkInDate: Date,
  totalAmount: number
) {
  const subject = 'Booking Confirmed - PGfy';
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #4F46E5;">Booking Confirmed!</h2>
      <p>Dear ${userName},</p>
      <p>Your booking has been confirmed successfully.</p>
      <div style="background-color: #F3F4F6; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3>Booking Details:</h3>
        <p><strong>Listing:</strong> ${listingName}</p>
        <p><strong>Booking ID:</strong> ${bookingId}</p>
        <p><strong>Check-in Date:</strong> ${checkInDate.toDateString()}</p>
        <p><strong>Total Amount:</strong> ₹${totalAmount}</p>
      </div>
      <p>Thank you for choosing PGfy!</p>
      <p>Best regards,<br>PGfy Team</p>
    </div>
  `;

  return await sendEmail(to, subject, html);
}

export async function sendPaymentFailureEmail(
  to: string,
  userName: string,
  bookingId: string
) {
  const subject = 'Payment Failed - PGfy';
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #DC2626;">Payment Failed</h2>
      <p>Dear ${userName},</p>
      <p>We were unable to process your payment for booking ${bookingId}.</p>
      <p>Please try again or contact our support team.</p>
      <p>Best regards,<br>PGfy Team</p>
    </div>
  `;

  return await sendEmail(to, subject, html);
}

// SMS functionality (mock implementation - replace with actual SMS service like Twilio)
export async function sendSMS(to: string, message: string) {
  try {
    // Mock SMS sending - replace with actual SMS service
    console.log(`SMS to ${to}: ${message}`);

    // Uncomment and configure for actual SMS sending
    // const twilio = require('twilio');
    // const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
    // await client.messages.create({
    //   body: message,
    //   from: process.env.TWILIO_PHONE_NUMBER,
    //   to: to
    // });

    return true;
  } catch (error) {
    console.error('SMS send error:', error);
    return false;
  }
}

export async function sendBookingConfirmationSMS(
  to: string,
  listingName: string,
  bookingId: string
) {
  const message = `PGfy: Your booking for ${listingName} is confirmed. Booking ID: ${bookingId}. Thank you!`;
  return await sendSMS(to, message);
}