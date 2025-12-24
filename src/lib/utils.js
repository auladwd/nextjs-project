/**
 * Utility Functions
 * Common helper functions used across the application
 */

/**
 * Format currency (BDT)
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-BD', {
    style: 'currency',
    currency: 'BDT',
    minimumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format date
 */
export function formatDate(date) {
  return new Intl.DateTimeFormat('en-BD', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
}

/**
 * Validate password
 * Rules: Minimum 6 characters, 1 uppercase, 1 lowercase
 */
export function validatePassword(password) {
  if (password.length < 6) {
    return { valid: false, message: 'Password must be at least 6 characters long' };
  }
  if (!/[A-Z]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one uppercase letter' };
  }
  if (!/[a-z]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one lowercase letter' };
  }
  return { valid: true, message: '' };
}

/**
 * Calculate booking cost
 */
export function calculateCost(basePrice, duration, unit = 'hours') {
  if (unit === 'days') {
    return basePrice * duration * 24; // Convert days to hours
  }
  return basePrice * duration;
}

