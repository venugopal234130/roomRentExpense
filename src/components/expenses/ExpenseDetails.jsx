import {
  Calendar,
  CreditCard,
  User,
  Tag,
  FileText,
  Pencil,
  ArrowLeft,
} from 'lucide-react';
import { CATEGORY_BADGE_STYLES } from '../../data/mockExpenses';
import { formatCurrency, formatDate } from '../../utils/formatCurrency';
import { Button } from '../common/Button';

export const ExpenseDetails = ({ expense, onEdit, onBack }) => {
  if (!expense) return null;

  const metaItems = [
    { label: 'Category', value: expense.category, icon: Tag },
    { label: 'Expense Date', value: formatDate(expense.date, 'long'), icon: Calendar },
    { label: 'Payment Method', value: expense.paymentMethod, icon: CreditCard },
    { label: 'Paid By', value: expense.paidBy, icon: User },
  ];

  return (
    <div className="space-y-5">
      {/* Amount Highlight Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-emerald-500 p-5 text-white">
        <span
          className={`inline-flex items-center rounded-full border bg-white/95 px-2.5 py-0.5 text-xs font-semibold ${
            CATEGORY_BADGE_STYLES[expense.category] || CATEGORY_BADGE_STYLES.Other
          }`}
        >
          {expense.category}
        </span>
        <h3 className="mt-3 text-xl font-bold leading-snug">{expense.title}</h3>
        <div className="mt-4 flex items-baseline justify-between border-t border-white/20 pt-3">
          <span className="text-xs font-medium text-blue-100 uppercase tracking-wide">
            Total Amount Paid
          </span>
          <span className="text-2xl font-extrabold tracking-tight">
            {formatCurrency(expense.amount)}
          </span>
        </div>
      </div>

      {/* Metadata Grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {metaItems.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm ring-1 ring-slate-200/70">
              <Icon className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                {label}
              </p>
              <p className="mt-0.5 text-sm font-semibold text-slate-800 break-words">
                {value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Description */}
      <div className="rounded-xl border border-slate-100 bg-white p-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400 mb-2">
          <FileText className="h-3.5 w-3.5" />
          Description / Notes
        </div>
        <p className="text-sm leading-relaxed text-slate-600">
          {expense.description || 'No additional description provided for this expense.'}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
        <Button variant="secondary" icon={ArrowLeft} onClick={onBack}>
          Back
        </Button>
        <Button variant="primary" icon={Pencil} onClick={() => onEdit(expense)}>
          Edit Expense
        </Button>
      </div>
    </div>
  );
};
