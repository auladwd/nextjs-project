/**
 * Book Service Button Component
 * Redirects to booking page if user is authenticated, otherwise to login
 */

'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function BookServiceButton({ serviceId }) {
  const { user } = useAuth();
  const router = useRouter();

  const handleBookClick = () => {
    if (user) {
      router.push(`/booking/${serviceId}`);
    } else {
      router.push(`/login?redirect=${encodeURIComponent(`/booking/${serviceId}`)}`);
    }
  };

  return (
    <button onClick={handleBookClick} className="btn-primary w-full text-lg py-4">
      Book This Service
    </button>
  );
}

