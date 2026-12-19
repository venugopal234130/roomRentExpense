import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Wallet,
  Home,
  Zap,
  Droplets,
  UtensilsCrossed,
  MoreHorizontal,
  PlusCircle,
  ListFilter,
  BarChart3,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useExpenses } from '../hooks/useExpenses';
import {
  getMonthlySeries,
  getCategoryBreakdown,
  getRecentExpenses,
} from '../utils/calculations';
import { SummaryCard } from '../components/dashboard/SummaryCard';
import { ExpenseChart } from '../components/dashboard/ExpenseChart';
import { CategoryChart } from '../components/dashboard/CategoryChart';
import { RecentExpenses } from '../components/dashboard/RecentExpenses';

export const Dashboard = () => {
  const { user } = useAuth();
  const { expenses, summary } = useExpenses();

  const monthlyData = useMemo(
    () => getMonthlySeries(expenses, null, 6),
    [expenses]
  );

  const categoryData = useMemo(
    () => getCategoryBreakdown(expenses),
    [expenses]
  );

  const recentExpenses = useMemo(
    () => getRecentExpenses(expenses, 5),
    [expenses]
  );

  const pct = (val) =>
    summary.totalExpenses > 0
      ? Number(((val / summary.totalExpenses) * 100).toFixed(1))
      : 0;

  const firstName = (user?.fullName || 'there').split(' ')[0];

  return (
    <div className="space-y-6">
      {/* Greeting & Quick Actions Header */}
      <div className="card p-5 sm:p-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between bg-gradient-to-r from-white via-white to-blue-50/60">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Financial Overview
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Welcome back, {firstName}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Tracking{' '}
            <span className="font-semibold text-slate-700">
              {summary.counts.all} expenses
            </span>{' '}
            across your shared accommodation. Every card and chart updates automatically.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link to="/add-expense" className="btn-primary">
            <PlusCircle className="h-4 w-4" />
            <span>Add New Expense</span>
          </Link>
          <Link to="/expenses" className="btn-secondary">
            <ListFilter className="h-4 w-4" />
            <span>View All Expenses</span>
          </Link>
          <Link
            to="/reports"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
          >
            <BarChart3 className="h-4 w-4" />
            <span>Reports</span>
          </Link>
        </div>
      </div>

      {/* 6 Dynamic Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <SummaryCard
          title="Total Expenses"
          amount={summary.totalExpenses}
          description={`Sum of all ${summary.counts.all} recorded entries`}
          icon={Wallet}
          featured
        />
        <SummaryCard
          title="Room Rent"
          amount={summary.totalRent}
          description={`${summary.counts.rent} monthly rent payments`}
          icon={Home}
          accent="blue"
          sharePercent={pct(summary.totalRent)}
        />
        <SummaryCard
          title="Electricity Bill"
          amount={summary.electricityTotal}
          description={`${summary.counts.electricity} power utility bills`}
          icon={Zap}
          accent="sky"
          sharePercent={pct(summary.electricityTotal)}
        />
        <SummaryCard
          title="Water Bill"
          amount={summary.waterTotal}
          description={`${summary.counts.water} water & RO entries`}
          icon={Droplets}
          accent="cyan"
          sharePercent={pct(summary.waterTotal)}
        />
        <SummaryCard
          title="Food & Groceries"
          amount={summary.foodTotal}
          description={`${summary.counts.food} grocery & pantry runs`}
          icon={UtensilsCrossed}
          accent="emerald"
          sharePercent={pct(summary.foodTotal)}
        />
        <SummaryCard
          title="Other Expenses"
          amount={summary.otherTotal}
          description={`WiFi, gas, cleaning, repairs (${summary.counts.other})`}
          icon={MoreHorizontal}
          accent="slate"
          sharePercent={pct(summary.otherTotal)}
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ExpenseChart data={monthlyData} />
        </div>
        <div className="lg:col-span-5">
          <CategoryChart data={categoryData} />
        </div>
      </div>

      {/* Recent Expenses Table */}
      <RecentExpenses expenses={recentExpenses} />
    </div>
  );
};
