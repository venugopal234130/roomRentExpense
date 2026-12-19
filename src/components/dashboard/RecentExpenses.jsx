import { Link } from 'react-router-dom';
import { ArrowRight, ReceiptText } from 'lucide-react';
import { CATEGORY_BADGE_STYLES } from '../../data/mockExpenses';
import { formatCurrency, formatDate } from '../../utils/formatCurrency';

export const RecentExpenses = ({ expenses = [] }) => {
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-5 py-4 sm:px-6">
        <div>
          <h3 className="text-base font-bold text-slate-900">Recent Expenses</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Latest {expenses.length} recorded transactions
          </p>
        </div>
        <Link
          to="/expenses"
          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
        >
          <span>View All</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {expenses.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 mb-3">
            <ReceiptText className="h-6 w-6" />
          </div>
          <p className="text-sm font-medium text-slate-700">No expenses recorded yet</p>
          <p className="text-xs text-slate-400 mt-1">
            Click &ldquo;Add Expense&rdquo; to log your first room expense.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-5 py-3 sm:px-6">Expense Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-5 py-3 text-right sm:px-6">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {expenses.map((expense) => (
                <tr
                  key={expense.id}
                  className="transition-colors hover:bg-slate-50/80"
                >
                  <td className="px-5 py-3.5 sm:px-6">
                    <p className="font-semibold text-slate-900 line-clamp-1">
                      {expense.title}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Paid by {expense.paidBy} • {expense.paymentMethod}
                    </p>
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                        CATEGORY_BADGE_STYLES[expense.category] ||
                        CATEGORY_BADGE_STYLES.Other
                      }`}
                    >
                      {expense.category}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap text-slate-500 text-xs sm:text-sm">
                    {formatDate(expense.date)}
                  </td>
                  <td className="px-5 py-3.5 sm:px-6 text-right whitespace-nowrap font-bold text-slate-900">
                    {formatCurrency(expense.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
