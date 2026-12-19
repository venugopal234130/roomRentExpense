import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { EXPENSE_CATEGORIES, PAYMENT_METHODS } from '../../data/mockExpenses';
import { Button } from '../common/Button';

export const ExpenseFilters = ({
  filters,
  onChange,
  onReset,
  hasActiveFilters,
}) => {
  const updateField = (field, value) => {
    onChange({ ...filters, [field]: value });
  };

  return (
    <div className="card p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
          <SlidersHorizontal className="h-4 w-4 text-blue-600" />
          <span>Search & Filter Expenses</span>
        </div>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            icon={RotateCcw}
            onClick={onReset}
            className="text-rose-600 hover:bg-rose-50 hover:text-rose-700"
          >
            Clear Filters
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
        {/* Search */}
        <div className="relative lg:col-span-4">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => updateField('search', e.target.value)}
            placeholder="Search by expense title or roommate..."
            className="input-base pl-10"
          />
        </div>

        {/* Category */}
        <div className="lg:col-span-2">
          <select
            value={filters.category}
            onChange={(e) => updateField('category', e.target.value)}
            aria-label="Filter by category"
            className="input-base"
          >
            <option value="">All Categories</option>
            {EXPENSE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Payment Method */}
        <div className="lg:col-span-2">
          <select
            value={filters.paymentMethod}
            onChange={(e) => updateField('paymentMethod', e.target.value)}
            aria-label="Filter by payment method"
            className="input-base"
          >
            <option value="">All Payments</option>
            {PAYMENT_METHODS.map((method) => (
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </select>
        </div>

        {/* Date Filter */}
        <div className="lg:col-span-2">
          <input
            type="date"
            value={filters.date}
            onChange={(e) => updateField('date', e.target.value)}
            aria-label="Filter by date"
            className="input-base"
          />
        </div>

        {/* Sort */}
        <div className="lg:col-span-2">
          <select
            value={filters.sortBy}
            onChange={(e) => updateField('sortBy', e.target.value)}
            aria-label="Sort expenses"
            className="input-base"
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="amount-desc">Amount: High to Low</option>
            <option value="amount-asc">Amount: Low to High</option>
          </select>
        </div>
      </div>
    </div>
  );
};
