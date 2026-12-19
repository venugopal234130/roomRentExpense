import { useRef, useEffect } from 'react';
import {
  Eye,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  ReceiptText,
} from 'lucide-react';
import { CATEGORY_BADGE_STYLES } from '../../data/mockExpenses';
import { formatCurrency, formatDate } from '../../utils/formatCurrency';

export const ExpenseTable = ({
  expenses = [],
  totalFilteredAmount = 0,
  totalFilteredCount = 0,
  currentPage = 1,
  totalPages = 1,
  pageSize = 8,
  sortBy = 'date-desc',
  onSortToggle,
  onPageChange,
  onView,
  onEdit,
  onDelete,
}) => {
  const scrollRef = useRef(null);
  const startIdx = totalFilteredCount === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endIdx = Math.min(currentPage * pageSize, totalFilteredCount);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = 0;
    }
  }, [totalFilteredCount, currentPage]);

  return (
    <div className="card overflow-hidden">
      {expenses.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 mb-3">
            <ReceiptText className="h-7 w-7" />
          </div>
          <h3 className="text-base font-bold text-slate-800">
            No matching expenses found
          </h3>
          <p className="mt-1 max-w-sm text-sm text-slate-500">
            Try adjusting your search or filter criteria, or add a new expense entry.
          </p>
        </div>
      ) : (
        <>
          <div ref={scrollRef} className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-3.5 sm:px-6">Expense Title</th>
                  <th className="px-4 py-3.5">Category</th>
                  <th className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => onSortToggle('amount')}
                      className="inline-flex items-center gap-1 uppercase hover:text-blue-600 transition-colors"
                    >
                      Amount
                      <ArrowUpDown
                        className={`h-3.5 w-3.5 ${
                          sortBy.startsWith('amount') ? 'text-blue-600' : 'text-slate-400'
                        }`}
                      />
                    </button>
                  </th>
                  <th className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => onSortToggle('date')}
                      className="inline-flex items-center gap-1 uppercase hover:text-blue-600 transition-colors"
                    >
                      Date
                      <ArrowUpDown
                        className={`h-3.5 w-3.5 ${
                          sortBy.startsWith('date') ? 'text-blue-600' : 'text-slate-400'
                        }`}
                      />
                    </button>
                  </th>
                  <th className="px-4 py-3.5">Payment Method</th>
                  <th className="px-4 py-3.5">Paid By</th>
                  <th className="px-5 py-3.5 text-right sm:px-6">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {expenses.map((expense) => (
                  <tr
                    key={expense.id}
                    className="group transition-colors hover:bg-blue-50/30"
                  >
                    <td className="px-5 py-3.5 sm:px-6 max-w-[260px]">
                      <p className="font-semibold text-slate-900 truncate">
                        {expense.title}
                      </p>
                      {expense.description && (
                        <p className="text-xs text-slate-400 truncate mt-0.5">
                          {expense.description}
                        </p>
                      )}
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
                    <td className="px-4 py-3.5 whitespace-nowrap font-bold text-slate-900">
                      {formatCurrency(expense.amount)}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap text-slate-600">
                      {formatDate(expense.date)}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span className="inline-flex items-center rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                        {expense.paymentMethod}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap text-slate-700 font-medium">
                      {expense.paidBy}
                    </td>
                    <td className="px-5 py-3.5 sm:px-6 whitespace-nowrap text-right">
                      <div className="inline-flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => onView(expense)}
                          title="View Details"
                          aria-label={`View ${expense.title}`}
                          className="rounded-lg p-2 text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onEdit(expense)}
                          title="Edit Expense"
                          aria-label={`Edit ${expense.title}`}
                          className="rounded-lg p-2 text-slate-500 transition hover:bg-emerald-50 hover:text-emerald-600"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(expense)}
                          title="Delete Expense"
                          aria-label={`Delete ${expense.title}`}
                          className="rounded-lg p-2 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-slate-200 bg-slate-50/90 text-sm">
                  <td
                    colSpan={2}
                    className="px-5 py-3.5 sm:px-6 font-semibold text-slate-600"
                  >
                    Filtered Total ({totalFilteredCount} entries)
                  </td>
                  <td className="px-4 py-3.5 font-extrabold text-blue-700 whitespace-nowrap">
                    {formatCurrency(totalFilteredAmount)}
                  </td>
                  <td colSpan={4} />
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Pagination Footer */}
          <div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-xs text-slate-500">
              Showing <span className="font-semibold text-slate-700">{startIdx}</span> to{' '}
              <span className="font-semibold text-slate-700">{endIdx}</span> of{' '}
              <span className="font-semibold text-slate-700">{totalFilteredCount}</span>{' '}
              expenses
            </p>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage <= 1}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((page) => {
                  if (totalPages <= 5) return true;
                  return (
                    page === 1 ||
                    page === totalPages ||
                    Math.abs(page - currentPage) <= 1
                  );
                })
                .map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => onPageChange(page)}
                    className={`h-8 min-w-[32px] rounded-lg px-2 text-xs font-semibold transition ${
                      page === currentPage
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {page}
                  </button>
                ))}

              <button
                type="button"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage >= totalPages}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
