export const formatCurrency = (amount, options = {}) => {
  const value = Number(amount) || 0;
  const { compact = false, maximumFractionDigits = 0 } = options;

  if (compact && Math.abs(value) >= 100000) {
    return `₹${(value / 100000).toFixed(1)}L`;
  }
  if (compact && Math.abs(value) >= 1000) {
    return `₹${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}k`;
  }

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits,
  }).format(value);
};

export const formatDate = (dateStr, format = 'medium') => {
  if (!dateStr) return '—';
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, (month || 1) - 1, day || 1);

  if (format === 'short') {
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
  }
  if (format === 'long') {
    return date.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  }
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export const getMonthName = (monthIndex, short = true) => {
  const date = new Date(2026, monthIndex, 1);
  return date.toLocaleDateString('en-IN', {
    month: short ? 'short' : 'long',
  });
};
