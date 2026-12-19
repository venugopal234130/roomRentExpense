import { CATEGORY_COLORS } from '../data/mockExpenses';
import { getMonthName } from './formatCurrency';

export const calculateSummaryTotals = (expenses = []) => {
  const totals = {
    totalExpenses: 0,
    totalRent: 0,
    electricityTotal: 0,
    waterTotal: 0,
    foodTotal: 0,
    otherTotal: 0,
    counts: {
      all: expenses.length,
      rent: 0,
      electricity: 0,
      water: 0,
      food: 0,
      other: 0,
    },
  };

  for (const exp of expenses) {
    const amount = Number(exp.amount) || 0;
    totals.totalExpenses += amount;

    switch (exp.category) {
      case 'Room Rent':
        totals.totalRent += amount;
        totals.counts.rent += 1;
        break;
      case 'Electricity Bill':
        totals.electricityTotal += amount;
        totals.counts.electricity += 1;
        break;
      case 'Water Bill':
        totals.waterTotal += amount;
        totals.counts.water += 1;
        break;
      case 'Food / Groceries':
        totals.foodTotal += amount;
        totals.counts.food += 1;
        break;
      default:
        totals.otherTotal += amount;
        totals.counts.other += 1;
        break;
    }
  }

  return totals;
};

export const getMonthlySeries = (expenses = [], year = null, limitMonths = 6) => {
  const monthBuckets = new Map();

  const filtered = year
    ? expenses.filter((e) => Number(e.date?.split('-')[0]) === Number(year))
    : expenses;

  if (year) {
    for (let m = 0; m < 12; m += 1) {
      const key = `${year}-${String(m + 1).padStart(2, '0')}`;
      monthBuckets.set(key, {
        key,
        label: getMonthName(m, true),
        fullLabel: `${getMonthName(m, false)} ${year}`,
        total: 0,
        rent: 0,
        utilities: 0,
        other: 0,
      });
    }
  }

  for (const exp of filtered) {
    if (!exp.date) continue;
    const [y, m] = exp.date.split('-').map(Number);
    const key = `${y}-${String(m).padStart(2, '0')}`;
    const amount = Number(exp.amount) || 0;

    if (!monthBuckets.has(key)) {
      monthBuckets.set(key, {
        key,
        label: `${getMonthName(m - 1, true)} ${String(y).slice(-2)}`,
        fullLabel: `${getMonthName(m - 1, false)} ${y}`,
        total: 0,
        rent: 0,
        utilities: 0,
        other: 0,
      });
    }

    const bucket = monthBuckets.get(key);
    bucket.total += amount;
    if (exp.category === 'Room Rent') {
      bucket.rent += amount;
    } else if (['Electricity Bill', 'Water Bill', 'Internet / WiFi', 'Gas'].includes(exp.category)) {
      bucket.utilities += amount;
    } else {
      bucket.other += amount;
    }
  }

  const sorted = Array.from(monthBuckets.values()).sort((a, b) => a.key.localeCompare(b.key));
  return year ? sorted : sorted.slice(-limitMonths);
};

export const getCategoryBreakdown = (expenses = []) => {
  const map = new Map();
  let grandTotal = 0;

  for (const exp of expenses) {
    const amount = Number(exp.amount) || 0;
    grandTotal += amount;
    map.set(exp.category, (map.get(exp.category) || 0) + amount);
  }

  return Array.from(map.entries())
    .map(([name, value]) => ({
      name,
      value,
      percentage: grandTotal > 0 ? Number(((value / grandTotal) * 100).toFixed(1)) : 0,
      color: CATEGORY_COLORS[name] || '#64748b',
    }))
    .sort((a, b) => b.value - a.value);
};

export const getAvailableYears = (expenses = []) => {
  const years = new Set([new Date().getFullYear()]);
  for (const exp of expenses) {
    const year = Number(exp.date?.split('-')[0]);
    if (year) years.add(year);
  }
  return Array.from(years).sort((a, b) => b - a);
};

export const getRecentExpenses = (expenses = [], count = 5) => {
  return [...expenses]
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
    .slice(0, count);
};

export const exportExpensesToCSV = (expenses = [], filename = 'room-expenses-report.csv') => {
  const headers = ['Title', 'Category', 'Amount (INR)', 'Date', 'Payment Method', 'Paid By', 'Description'];
  const escapeCsv = (value) => {
    const str = String(value ?? '');
    if (/[",\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = expenses.map((e) =>
    [e.title, e.category, e.amount, e.date, e.paymentMethod, e.paidBy, e.description || '']
      .map(escapeCsv)
      .join(',')
  );

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
