/**
 * Services Data (Mock Zapshift Resource)
 * Contains all available care services
 */

export const services = [
  {
    id: 'baby-care',
    name: 'Baby Care',
    description: 'Professional baby sitting services with experienced caregivers. We provide safe, nurturing care for your little ones.',
    features: [
      'Experienced and verified caregivers',
      '24/7 availability',
      'Safe and secure environment',
      'Age-appropriate activities',
      'Emergency support',
    ],
    basePrice: 500, // Base price per hour
    image: '/images/baby-care.jpg',
  },
  {
    id: 'elderly-care',
    name: 'Elderly Care',
    description: 'Compassionate elderly care services to help your loved ones maintain independence and quality of life.',
    features: [
      'Trained caregivers',
      'Medical assistance support',
      'Daily living activities',
      'Companionship',
      'Medication reminders',
    ],
    basePrice: 600, // Base price per hour
    image: '/images/elderly-care.jpg',
  },
  {
    id: 'sick-patient-care',
    name: 'Sick Patient Care',
    description: 'Specialized care for patients recovering from illness or surgery, with medical knowledge and attention.',
    features: [
      'Medical care expertise',
      'Post-surgery support',
      'Medication management',
      'Health monitoring',
      'Recovery assistance',
    ],
    basePrice: 700, // Base price per hour
    image: '/images/sick-patient-care.jpg',
  },
];

/**
 * Get service by ID
 */
export function getServiceById(id) {
  return services.find((service) => service.id === id);
}

/**
 * Get all services
 */
export function getAllServices() {
  return services;
}

