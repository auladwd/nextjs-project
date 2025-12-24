/**
 * Service Detail Page
 * Displays detailed information about a specific service
 */

import { getServiceById } from '@/lib/services';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import BookServiceButton from '@/components/BookServiceButton';

export async function generateMetadata({ params }) {
  const service = getServiceById(params.id);

  if (!service) {
    return {
      title: 'Service Not Found - Care.xyz',
    };
  }

  return {
    title: `${service.name} - Care.xyz`,
    description: service.description,
  };
}

export default function ServiceDetailPage({ params }) {
  const service = getServiceById(params.id);

  if (!service) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="mb-8">
        <ol className="flex items-center space-x-2 text-sm text-gray-600">
          <li>
            <Link href="/" className="hover:text-primary-600">
              Home
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link href="/#services" className="hover:text-primary-600">
              Services
            </Link>
          </li>
          <li>/</li>
          <li className="text-gray-900">{service.name}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Service Image */}
        <div className="bg-primary-100 h-96 rounded-lg flex items-center justify-center">
          <svg
            className="w-32 h-32 text-primary-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </div>

        {/* Service Details */}
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {service.name}
          </h1>
          <p className="text-lg text-gray-600 mb-6">{service.description}</p>

          <div className="mb-8">
            <span className="text-4xl font-bold text-primary-600">
              ৳{service.basePrice}
            </span>
            <span className="text-gray-600 text-lg">/hour</span>
          </div>

          {/* Features */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              What&apos;s Included
            </h2>
            <ul className="space-y-2">
              {service.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <svg
                    className="w-6 h-6 text-primary-600 mr-2 flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Book Service Button */}
          <BookServiceButton serviceId={service.id} />
        </div>
      </div>
    </div>
  );
}
