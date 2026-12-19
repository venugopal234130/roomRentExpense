import { Link, useLocation } from 'react-router-dom';
import { Menu, Plus, Calendar } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { formatCurrency } from '../../utils/formatCurrency';
import { useExpenses } from '../../hooks/useExpenses';

const PAGE_TITLES = {
  '/dashboard': {
    title: 'Dashboard',
    subtitle: 'Overview of your shared room rent & utility expenses',
  },
  '/add-expense': {
    title: 'Add Expense',
    subtitle: 'Record a new rent payment, utility bill, or shared purchase',
  },
  '/expenses': {
    title: 'All Expenses',
    subtitle: 'Search, filter, inspect, edit, or delete recorded expenses',
  },
  '/reports': {
    title: 'Reports & Analytics',
    subtitle: 'Monthly trends, category breakdown, and CSV export',
  },
  '/profile': {
    title: 'Profile Settings',
    subtitle: 'Manage your account details and demo password',
  },
};

export const Navbar = ({ onMenuClick }) => {
  const location = useLocation();
  const { user } = useAuth();
  const { summary } = useExpenses();

  const pageMeta = PAGE_TITLES[location.pathname] || PAGE_TITLES['/dashboard'];
  const todayLabel = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const initials = (user?.fullName || 'U')
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open menu"
          className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="min-w-0">
          <h1 className="truncate text-lg font-bold tracking-tight text-slate-900">
            {pageMeta.title}
          </h1>
          <p className="hidden truncate text-xs text-slate-500 sm:block">
            {pageMeta.subtitle}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <div className="hidden items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 whitespace-nowrap shrink-0 xl:flex">
          <Calendar className="h-3.5 w-3.5 text-slate-400 shrink-0" />
          <span>{todayLabel}</span>
        </div>

        <div className="hidden items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200/70 whitespace-nowrap shrink-0 md:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
          <span>Total: {formatCurrency(summary.totalExpenses)}</span>
        </div>

        <Link
          to="/add-expense"
          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-blue-700 active:scale-[0.98] whitespace-nowrap shrink-0 sm:px-3.5 sm:text-sm"
        >
          <Plus className="h-4 w-4 shrink-0" />
          <span className="hidden sm:inline">Add Expense</span>
        </Link>

        <Link
          to="/profile"
          title="Open profile"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-emerald-500 text-xs font-bold text-white shadow-sm ring-2 ring-white transition-transform hover:scale-105"
        >
          {initials}
        </Link>
      </div>
    </header>
  );
};
