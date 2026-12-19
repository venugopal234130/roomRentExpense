import { useState, useMemo } from 'react';
import { toast } from 'sonner';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import {
  Download,
  Calendar,
  TrendingUp,
  Home,
  Wallet,
  Layers,
} from 'lucide-react';
import { useExpenses } from '../hooks/useExpenses';
import {
  calculateSummaryTotals,
  getAvailableYears,
  getMonthlySeries,
  getCategoryBreakdown,
  exportExpensesToCSV,
} from '../utils/calculations';
import { formatCurrency, getMonthName } from '../utils/formatCurrency';
import { ExpenseChart } from '../components/dashboard/ExpenseChart';
import { CategoryChart } from '../components/dashboard/CategoryChart';
import { Button } from '../components/common/Button';

const TrendTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg text-xs">
      <p className="font-bold text-slate-900">{item.fullLabel || item.label}</p>
      <p className="mt-1 flex items-center gap-1.5 text-emerald-700 font-semibold">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        Spending: {formatCurrency(item.total)}
      </p>
    </div>
  );
};

export const Reports = () => {
  const { expenses } = useExpenses();
  const availableYears = useMemo(() => getAvailableYears(expenses), [expenses]);

  const [selectedYear, setSelectedYear] = useState(
    () => availableYears[0] || new Date().getFullYear()
  );
  const [selectedMonth, setSelectedMonth] = useState('all');

  const yearlyExpenses = useMemo(
    () =>
      expenses.filter(
        (e) => Number(e.date?.split('-')[0]) === Number(selectedYear)
      ),
    [expenses, selectedYear]
  );

  const periodExpenses = useMemo(() => {
    if (selectedMonth === 'all') return yearlyExpenses;
    const monthNum = Number(selectedMonth);
    return yearlyExpenses.filter(
      (e) => Number(e.date?.split('-')[1]) === monthNum
    );
  }, [yearlyExpenses, selectedMonth]);

  const yearlyTotals = useMemo(
    () => calculateSummaryTotals(yearlyExpenses),
    [yearlyExpenses]
  );

  const periodTotals = useMemo(
    () => calculateSummaryTotals(periodExpenses),
    [periodExpenses]
  );

  const monthlySeries = useMemo(
    () => getMonthlySeries(expenses, selectedYear),
    [expenses, selectedYear]
  );

  const categoryBreakdown = useMemo(
    () => getCategoryBreakdown(periodExpenses),
    [periodExpenses]
  );

  const activePeriodLabel =
    selectedMonth === 'all'
      ? `Full Year ${selectedYear}`
      : `${getMonthName(Number(selectedMonth) - 1, false)} ${selectedYear}`;

  const handleExportCSV = () => {
    if (periodExpenses.length === 0) {
      toast.error('No expenses available to export for this period.');
      return;
    }
    const slug =
      selectedMonth === 'all'
        ? `room-expenses-${selectedYear}.csv`
        : `room-expenses-${selectedYear}-${String(selectedMonth).padStart(2, '0')}.csv`;
    exportExpensesToCSV(periodExpenses, slug);
    toast.success(`Exported ${periodExpenses.length} expenses to ${slug}`);
  };

  const monthOptions = Array.from({ length: 12 }, (_, idx) => ({
    value: String(idx + 1),
    label: getMonthName(idx, false),
  }));

  const activeMonthCount = useMemo(() => {
    const active = monthlySeries.filter((m) => m.total > 0).length;
    return active || 1;
  }, [monthlySeries]);

  const avgMonthlySpend = yearlyTotals.totalExpenses / activeMonthCount;

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="card p-5 sm:p-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Expense Reports
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Analyzing <span className="font-semibold text-slate-700">{activePeriodLabel}</span> ({periodExpenses.length} records)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              aria-label="Select month"
              className="input-base pl-9 pr-8 py-2 text-sm min-w-[148px]"
            >
              <option value="all">All Months</option>
              {monthOptions.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            aria-label="Select year"
            className="input-base py-2 text-sm min-w-[100px] w-auto"
          >
            {availableYears.map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>

          <Button
            variant="emerald"
            icon={Download}
            onClick={handleExportCSV}
            size="md"
          >
            Download CSV
          </Button>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="card card-hover p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {selectedMonth === 'all' ? 'Yearly Expenses' : 'Monthly Expenses'}
              </p>
              <p className="mt-2 text-2xl font-extrabold text-slate-900">
                {formatCurrency(periodTotals.totalExpenses)}
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Wallet className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-2.5 text-xs text-slate-500">
            Total spending in {activePeriodLabel}
          </p>
        </div>

        <div className="card card-hover p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Total Rent Paid
              </p>
              <p className="mt-2 text-2xl font-extrabold text-slate-900">
                {formatCurrency(periodTotals.totalRent)}
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Home className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-2.5 text-xs text-slate-500">
            {periodTotals.totalExpenses > 0
              ? `${((periodTotals.totalRent / periodTotals.totalExpenses) * 100).toFixed(1)}% of period total`
              : 'No rent recorded'}
          </p>
        </div>

        <div className="card card-hover p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Avg. Monthly Spend
              </p>
              <p className="mt-2 text-2xl font-extrabold text-slate-900">
                {formatCurrency(avgMonthlySpend)}
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <TrendingUp className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-2.5 text-xs text-slate-500">
            Across {activeMonthCount} active month{activeMonthCount > 1 ? 's' : ''} in {selectedYear}
          </p>
        </div>

        <div className="card card-hover p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Full Year {selectedYear}
              </p>
              <p className="mt-2 text-2xl font-extrabold text-slate-900">
                {formatCurrency(yearlyTotals.totalExpenses)}
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
              <Layers className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-2.5 text-xs text-slate-500">
            {yearlyTotals.counts.all} entries recorded this year
          </p>
        </div>
      </div>

      {/* Bar Chart & Pie Chart */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ExpenseChart
            data={monthlySeries}
            title={`Monthly Spending (${selectedYear})`}
            subtitle="Month-by-month comparison of total room expenses"
          />
        </div>
        <div className="lg:col-span-5">
          <CategoryChart
            data={categoryBreakdown}
            title="Category-wise Expenses"
            subtitle={`Breakdown for ${activePeriodLabel}`}
          />
        </div>
      </div>

      {/* Spending Trend Line Chart */}
      <div className="card p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 mb-5">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Spending Trend ({selectedYear})
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Track how room expenses fluctuate month over month
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Monthly Trend
          </span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={monthlySeries}
              margin={{ top: 10, right: 16, left: -12, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e2e8f0"
              />
              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 11 }}
                tickFormatter={(v) => formatCurrency(v, { compact: true })}
              />
              <Tooltip content={<TrendTooltip />} />
              <Line
                type="monotone"
                dataKey="total"
                stroke="#10b981"
                strokeWidth={3}
                dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 6, fill: '#059669', stroke: '#fff', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category-wise Summary Table */}
      <div className="card overflow-hidden">
        <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
          <h3 className="text-base font-bold text-slate-900">
            Category-wise Breakdown ({activePeriodLabel})
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Exact INR totals and share percentage per expense category
          </p>
        </div>

        {categoryBreakdown.length === 0 ? (
          <div className="py-12 text-center text-sm text-slate-500">
            No expenses found for {activePeriodLabel}.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-3 sm:px-6">Category</th>
                  <th className="px-4 py-3">Share</th>
                  <th className="px-4 py-3 w-48 hidden sm:table-cell">Distribution</th>
                  <th className="px-5 py-3 text-right sm:px-6">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {categoryBreakdown.map((item) => (
                  <tr key={item.name} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-5 py-3.5 sm:px-6 font-semibold text-slate-800">
                      <span className="inline-flex items-center gap-2.5">
                        <span
                          className="h-3 w-3 rounded-full shrink-0"
                          style={{ backgroundColor: item.color }}
                        />
                        {item.name}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600 font-medium">
                      {item.percentage}%
                    </td>
                    <td className="px-4 py-3.5 hidden sm:table-cell">
                      <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${item.percentage}%`,
                            backgroundColor: item.color,
                          }}
                        />
                      </div>
                    </td>
                    <td className="px-5 py-3.5 sm:px-6 text-right font-bold text-slate-900">
                      {formatCurrency(item.value)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
