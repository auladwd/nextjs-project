/**
 * Booking Page
 * Allows users to book a service with duration, location selection, and payment
 */

'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import PrivateRoute from '@/components/PrivateRoute';
import { getServiceById } from '@/lib/services';
import { calculateCost, formatCurrency } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';

// Initialize Stripe
const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
);

// Bangladesh divisions and districts data
const divisions = {
  Dhaka: ['Dhaka', 'Gazipur', 'Narayanganj', 'Tangail'],
  Chittagong: ['Chittagong', "Cox's Bazar", 'Comilla', 'Feni'],
  Rajshahi: ['Rajshahi', 'Bogra', 'Pabna', 'Sirajganj'],
  Khulna: ['Khulna', 'Jessore', 'Satkhira', 'Bagerhat'],
  Barisal: ['Barisal', 'Patuakhali', 'Bhola', 'Jhalokati'],
  Sylhet: ['Sylhet', 'Moulvibazar', 'Habiganj', 'Sunamganj'],
  Rangpur: ['Rangpur', 'Dinajpur', 'Gaibandha', 'Kurigram'],
  Mymensingh: ['Mymensingh', 'Netrokona', 'Jamalpur', 'Sherpur'],
};

function BookingForm({ service }) {
  const { user } = useAuth();
  const router = useRouter();
  const stripe = useStripe();
  const elements = useElements();

  const [duration, setDuration] = useState(1);
  const [durationUnit, setDurationUnit] = useState('hours');
  const [location, setLocation] = useState({
    division: '',
    district: '',
    city: '',
    area: '',
    address: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const totalCost = calculateCost(service.basePrice, duration, durationUnit);

  const handleLocationChange = (field, value) => {
    setLocation(prev => {
      const updated = { ...prev, [field]: value };
      // Reset dependent fields
      if (field === 'division') {
        updated.district = '';
        updated.city = '';
        updated.area = '';
      }
      if (field === 'district') {
        updated.city = '';
        updated.area = '';
      }
      return updated;
    });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');

    // Validate location
    if (
      !location.division ||
      !location.district ||
      !location.city ||
      !location.area ||
      !location.address
    ) {
      setError('Please fill in all location fields');
      return;
    }

    if (!stripe || !elements) {
      return;
    }

    setLoading(true);

    try {
      // Create payment intent
      const response = await fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: totalCost,
          currency: 'bdt',
        }),
      });

      const { clientSecret, error: paymentError } = await response.json();

      if (paymentError) {
        setError(paymentError);
        setLoading(false);
        return;
      }

      // Confirm payment
      const cardElement = elements.getElement(CardElement);
      const { error: confirmError, paymentIntent } =
        await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: cardElement,
            billing_details: {
              email: user.email,
            },
          },
        });

      if (confirmError) {
        setError(confirmError.message);
        setLoading(false);
        return;
      }

      if (paymentIntent.status === 'succeeded') {
        // Save booking to database
        const bookingResponse = await fetch('/api/bookings', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userEmail: user.email,
            serviceName: service.name,
            duration: `${duration} ${durationUnit}`,
            location: location,
            totalCost: totalCost,
            paymentIntentId: paymentIntent.id,
          }),
        });

        const bookingResult = await bookingResponse.json();

        if (bookingResult.success) {
          router.push('/my-bookings?success=true');
        } else {
          setError(bookingResult.error || 'Failed to save booking');
        }
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Book {service.name}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Service Info */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Service Details</h2>
          <p className="text-gray-600 mb-2">{service.description}</p>
          <p className="text-lg">
            Base Price:{' '}
            <span className="font-semibold">৳{service.basePrice}/hour</span>
          </p>
        </div>

        {/* Duration Selection */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Select Duration</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Duration
              </label>
              <input
                type="number"
                min="1"
                value={duration}
                onChange={e => setDuration(parseInt(e.target.value) || 1)}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Unit
              </label>
              <select
                value={durationUnit}
                onChange={e => setDurationUnit(e.target.value)}
                className="input-field"
              >
                <option value="hours">Hours</option>
                <option value="days">Days</option>
              </select>
            </div>
          </div>
        </div>

        {/* Location Selection */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Select Location</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Division <span className="text-red-500">*</span>
              </label>
              <select
                value={location.division}
                onChange={e => handleLocationChange('division', e.target.value)}
                className="input-field"
                required
              >
                <option value="">Select Division</option>
                {Object.keys(divisions).map(div => (
                  <option key={div} value={div}>
                    {div}
                  </option>
                ))}
              </select>
            </div>

            {location.division && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  District <span className="text-red-500">*</span>
                </label>
                <select
                  value={location.district}
                  onChange={e =>
                    handleLocationChange('district', e.target.value)
                  }
                  className="input-field"
                  required
                >
                  <option value="">Select District</option>
                  {divisions[location.division]?.map(dist => (
                    <option key={dist} value={dist}>
                      {dist}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {location.district && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={location.city}
                  onChange={e => handleLocationChange('city', e.target.value)}
                  className="input-field"
                  placeholder="Enter city name"
                  required
                />
              </div>
            )}

            {location.city && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Area <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={location.area}
                  onChange={e => handleLocationChange('area', e.target.value)}
                  className="input-field"
                  placeholder="Enter area name"
                  required
                />
              </div>
            )}

            {location.area && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={location.address}
                  onChange={e =>
                    handleLocationChange('address', e.target.value)
                  }
                  className="input-field"
                  rows="3"
                  placeholder="Enter full address"
                  required
                />
              </div>
            )}
          </div>
        </div>

        {/* Cost Calculation */}
        <div className="card bg-primary-50">
          <h2 className="text-xl font-semibold mb-4">Cost Summary</h2>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Duration:</span>
              <span>
                {duration} {durationUnit}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Base Price:</span>
              <span>৳{service.basePrice}/hour</span>
            </div>
            <div className="border-t pt-2 flex justify-between text-lg font-bold">
              <span>Total Cost:</span>
              <span className="text-primary-600">
                {formatCurrency(totalCost)}
              </span>
            </div>
          </div>
        </div>

        {/* Payment */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Payment Information</h2>
          <div className="border border-gray-300 rounded-lg p-4">
            <CardElement
              options={{
                style: {
                  base: {
                    fontSize: '16px',
                    color: '#424770',
                    '::placeholder': {
                      color: '#aab7c4',
                    },
                  },
                  invalid: {
                    color: '#9e2146',
                  },
                },
              }}
            />
          </div>
          <p className="mt-2 text-sm text-gray-500">
            Use test card: 4242 4242 4242 4242 | Any future expiry | Any CVC
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !stripe}
          className="btn-primary w-full text-lg py-4"
        >
          {loading ? 'Processing...' : `Pay ${formatCurrency(totalCost)}`}
        </button>
      </form>
    </div>
  );
}

export default function BookingPage({ params }) {
  const service = getServiceById(params.service_id);

  if (!service) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Service Not Found
        </h1>
        <p className="text-gray-600 mb-6">
          The service you&apos;re looking for doesn&apos;t exist.
        </p>
        <a href="/" className="btn-primary">
          Go Home
        </a>
      </div>
    );
  }

  return (
    <PrivateRoute>
      <Elements stripe={stripePromise}>
        <BookingForm service={service} />
      </Elements>
    </PrivateRoute>
  );
}
