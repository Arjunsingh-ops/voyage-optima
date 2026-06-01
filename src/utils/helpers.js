/**
 * Format a number with commas as thousand separators
 */
export function formatNumber(num) {
  if (typeof num !== 'number') return num;
  return num.toLocaleString('en-US');
}

/**
 * Format currency value
 */
export function formatCurrency(value, currency = 'USD') {
  if (typeof value !== 'number') return value;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Format distance in nautical miles
 */
export function formatDistance(nm) {
  return `${formatNumber(nm)} NM`;
}

/**
 * Get risk level color class
 */
export function getRiskColor(risk) {
  if (risk <= 20) return { text: 'text-emerald-400', bg: 'bg-emerald-500', status: 'safe' };
  if (risk <= 50) return { text: 'text-amber-400', bg: 'bg-amber-500', status: 'warning' };
  return { text: 'text-rose-400', bg: 'bg-rose-500', status: 'danger' };
}

/**
 * Calculate ETA based on distance and speed
 */
export function calculateETA(distanceNM, speedKnots) {
  const hours = distanceNM / speedKnots;
  const days = Math.floor(hours / 24);
  const remainingHours = Math.floor(hours % 24);
  return { days, hours: remainingHours, totalHours: hours };
}

/**
 * Debounce a function
 */
export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
