'use client';

import { useState } from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import CheckoutForm from './CheckoutForm';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  listing: {
    id: string;
    name: string;
    price: number;
  };
}

export default function BookingModal({ isOpen, onClose, listing }: BookingModalProps) {
  const [clientSecret, setClientSecret] = useState('');
  const [bookingDetails, setBookingDetails] = useState({
    checkInDate: '',
    duration: 1,
  });

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch('/api/book', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          listingId: listing.id,
          checkInDate: bookingDetails.checkInDate,
          duration: bookingDetails.duration,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setClientSecret(data.data.paymentIntent.clientSecret);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error('Booking error:', error);
      alert('An error occurred. Please try again.');
    }
  };

  if (!isOpen) return null;

  const totalAmount = listing.price * bookingDetails.duration;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-96 shadow-lg rounded-md bg-white">
        <div className="mt-3">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Book {listing.name}</h3>

          {!clientSecret ? (
            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Check-in Date</label>
                <input
                  type="date"
                  required
                  min={new Date().toISOString().split('T')[0]}
                  value={bookingDetails.checkInDate}
                  onChange={(e) => setBookingDetails({ ...bookingDetails, checkInDate: e.target.value })}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Duration (months)</label>
                <select
                  value={bookingDetails.duration}
                  onChange={(e) => setBookingDetails({ ...bookingDetails, duration: parseInt(e.target.value) })}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                >
                  {[1, 2, 3, 6, 12].map((months) => (
                    <option key={months} value={months}>
                      {months} month{months > 1 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div className="bg-gray-50 p-3 rounded-md">
                <div className="flex justify-between text-sm">
                  <span>Monthly Rent:</span>
                  <span>₹{listing.price}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Duration:</span>
                  <span>{bookingDetails.duration} month{bookingDetails.duration > 1 ? 's' : ''}</span>
                </div>
                <div className="flex justify-between font-semibold text-lg border-t pt-2 mt-2">
                  <span>Total:</span>
                  <span>₹{totalAmount}</span>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700"
                >
                  Proceed to Payment
                </button>
              </div>
            </form>
          ) : (
            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <CheckoutForm onSuccess={onClose} />
            </Elements>
          )}
        </div>
      </div>
    </div>
  );
}