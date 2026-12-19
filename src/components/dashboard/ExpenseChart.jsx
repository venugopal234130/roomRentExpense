import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { BarChart3 } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg text-xs space-y-1.5">
      <p className="font-bold text-slate-900">{item.fullLabel || item.label}</p>
      <div className="flex items-center justify-between gap-6">
        <span className="flex items-center gap-1.5 text-slate-500">
          <span className="h-2 w-2 rounded-full bg-blue-600" />
          Total Spend
        </span>
        <span className="font-bold text-slate-900">
          {formatCurrency(item.total)}
        </span>
      </div>
      {item.rent > 0 && (
        <div className="flex items-center justify-between gap-6 text-slate-500">
          <span>Rent</span>
          <span className="font-medium text-slate-700">
            {formatCurrency(item.rent)}
          </span>
        </div>
      )}
      {item.utilities > 0 && (
        <div className="flex items-center justify-between gap-6 text-slate-500">
          <span>Utilities</span>
          <span className="font-medium text-slate-700">
            {formatCurrency(item.utilities)}
          </span>
        </div>
      )}
    </div>
  );
};

export const ExpenseChart = ({
  data = [],
  title = 'Monthly Expense Overview',
  subtitle = 'Compare total room spending across months',
}) => {
  const hasData = data.some((d) => d.total > 0);

  return (
    <div className="card p-5 sm:p-6 h-full flex flex-col">
      <div className="flex items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="text-base font-bold text-slate-900">{title}</h3>
          <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 font-medium text-blue-700">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            INR (₹)
          </span>
        </div>
      </div>

      {!hasData ? (
        <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 mb-3">
            <BarChart3 className="h-6 w-6" />
          </div>
          <p className="text-sm font-medium text-slate-700">No monthly data yet</p>
          <p className="text-xs text-slate-400 mt-1">
            Add expenses to visualize monthly spending comparisons.
          </p>
        </div>
      ) : (
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
            >
              <defs>
                <linearGradient id="blueBarGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563eb" stopOpacity={1} />
                  <stop offset="100%" stopColor="#60a5fa" stopOpacity={0.85} />
                </linearGradient>
              </defs>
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
                dy={6}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 11 }}
                tickFormatter={(v) => formatCurrency(v, { compact: true })}
              />
              <Tooltip
                content={<CustomTooltip />}
                cursor={{ fill: '#f1f5f9', radius: 8 }}
              />
              <Bar
                dataKey="total"
                fill="url(#blueBarGradient)"
                radius={[8, 8, 2, 2]}
                maxBarSize={44}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};
