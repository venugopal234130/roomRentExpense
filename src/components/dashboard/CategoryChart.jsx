import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from 'recharts';
import { PieChart as PieIcon } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-lg text-xs">
      <div className="flex items-center gap-2 font-bold text-slate-900">
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: item.color }}
        />
        {item.name}
      </div>
      <p className="mt-1 text-slate-600">
        {formatCurrency(item.value)} ({item.percentage}%)
      </p>
    </div>
  );
};

export const CategoryChart = ({
  data = [],
  title = 'Expense Category Breakdown',
  subtitle = 'Share of total spending by category',
}) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="card p-5 sm:p-6 h-full flex flex-col">
      <div className="mb-4">
        <h3 className="text-base font-bold text-slate-900">{title}</h3>
        <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
      </div>

      {data.length === 0 || total === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 mb-3">
            <PieIcon className="h-6 w-6" />
          </div>
          <p className="text-sm font-medium text-slate-700">No category data</p>
          <p className="text-xs text-slate-400 mt-1">
            Expenses will appear here grouped by category.
          </p>
        </div>
      ) : (
        <div className="flex flex-col flex-1 justify-between gap-4">
          <div className="relative h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={88}
                  paddingAngle={2.5}
                  dataKey="value"
                  stroke="none"
                >
                  {data.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[11px] font-medium text-slate-400">Total</span>
              <span className="text-base font-extrabold text-slate-900">
                {formatCurrency(total, { compact: true })}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 max-h-40 overflow-y-auto pr-1">
            {data.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-2 text-xs rounded-lg px-2 py-1 hover:bg-slate-50 transition-colors"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="truncate font-medium text-slate-700">
                    {item.name}
                  </span>
                </span>
                <span className="shrink-0 font-semibold text-slate-900">
                  {item.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
