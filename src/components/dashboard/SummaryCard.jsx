import { formatCurrency } from '../../utils/formatCurrency';

const ACCENT_STYLES = {
  blue: {
    iconBg: 'bg-blue-50 text-blue-600 ring-blue-100',
    badge: 'bg-blue-50 text-blue-700',
    bar: 'bg-blue-500',
  },
  emerald: {
    iconBg: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
    badge: 'bg-emerald-50 text-emerald-700',
    bar: 'bg-emerald-500',
  },
  sky: {
    iconBg: 'bg-sky-50 text-sky-600 ring-sky-100',
    badge: 'bg-sky-50 text-sky-700',
    bar: 'bg-sky-500',
  },
  cyan: {
    iconBg: 'bg-cyan-50 text-cyan-600 ring-cyan-100',
    badge: 'bg-cyan-50 text-cyan-700',
    bar: 'bg-cyan-500',
  },
  indigo: {
    iconBg: 'bg-indigo-50 text-indigo-600 ring-indigo-100',
    badge: 'bg-indigo-50 text-indigo-700',
    bar: 'bg-indigo-500',
  },
  slate: {
    iconBg: 'bg-slate-100 text-slate-600 ring-slate-200',
    badge: 'bg-slate-100 text-slate-700',
    bar: 'bg-slate-500',
  },
};

export const SummaryCard = ({
  title,
  amount,
  description,
  icon: Icon,
  accent = 'blue',
  sharePercent,
  featured = false,
}) => {
  const styles = ACCENT_STYLES[accent] || ACCENT_STYLES.blue;

  if (featured) {
    return (
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-blue-600 to-emerald-500 p-5 text-white shadow-card transition-all duration-200 hover:shadow-card-hover hover:-translate-y-0.5">
        <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10" />
        <div className="relative flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-100">
              {title}
            </p>
            <p className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
              {formatCurrency(amount)}
            </p>
          </div>
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm border border-white/20">
            <Icon className="h-5 w-5 text-white" />
          </div>
        </div>
        <p className="relative mt-3 text-xs text-blue-50/95">{description}</p>
      </div>
    );
  }

  return (
    <div className="card card-hover p-5 flex flex-col justify-between">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {title}
          </p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            {formatCurrency(amount)}
          </p>
        </div>
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ${styles.iconBg}`}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="truncate text-slate-500">{description}</span>
          {typeof sharePercent === 'number' && (
            <span className={`shrink-0 rounded-full px-2 py-0.5 font-semibold ${styles.badge}`}>
              {sharePercent}%
            </span>
          )}
        </div>
        {typeof sharePercent === 'number' && (
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full transition-all duration-500 ${styles.bar}`}
              style={{ width: `${Math.min(100, Math.max(0, sharePercent))}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );
};
