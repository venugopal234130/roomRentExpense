import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Lightbulb, ArrowRight, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useExpenses } from '../hooks/useExpenses';
import { formatCurrency } from '../utils/formatCurrency';
import { ExpenseForm } from '../components/expenses/ExpenseForm';

export const AddExpense = () => {
  const { addExpense, summary } = useExpenses();
  const navigate = useNavigate();

  const handleAdd = (data) => {
    addExpense(data);
    toast.success(`Added "${data.title}" (${formatCurrency(data.amount)})!`);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Main Form */}
      <div className="lg:col-span-8">
        <div className="card p-6 sm:p-7">
          <div className="mb-6 border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-900">
              Record New Expense
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Fill in the expense details below. Dashboard totals, charts, and the expenses table update immediately.
            </p>
          </div>

          <ExpenseForm
            onSubmit={handleAdd}
            onCancel={() => navigate('/expenses')}
            submitLabel="Add Expense"
            resetOnSubmit
          />
        </div>
      </div>

      {/* Side Summary & Tips Panel */}
      <div className="lg:col-span-4 space-y-5">
        <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-emerald-500 p-5 text-white shadow-card">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-100">
              Live Total Spend
            </p>
            <Wallet className="h-5 w-5 text-white/85" />
          </div>
          <p className="mt-2 text-3xl font-extrabold tracking-tight">
            {formatCurrency(summary.totalExpenses)}
          </p>
          <p className="mt-1.5 text-xs text-blue-100">
            Across {summary.counts.all} recorded room expenses
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-white/20 pt-4 text-xs">
            <div className="rounded-xl bg-white/10 p-2.5">
              <p className="text-blue-100">Room Rent</p>
              <p className="mt-0.5 font-bold text-sm">
                {formatCurrency(summary.totalRent)}
              </p>
            </div>
            <div className="rounded-xl bg-white/10 p-2.5">
              <p className="text-blue-100">Groceries</p>
              <p className="mt-0.5 font-bold text-sm">
                {formatCurrency(summary.foodTotal)}
              </p>
            </div>
          </div>
          <Link
            to="/expenses"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white/15 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/25"
          >
            View All Expenses
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="card p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
              <Lightbulb className="h-4 w-4" />
            </div>
            Quick Entry Tips
          </div>
          <ul className="space-y-2.5 text-xs leading-relaxed text-slate-600">
            <li>• Use clear titles like <strong>&ldquo;BESCOM Electricity Bill&rdquo;</strong> to make search faster later.</li>
            <li>• Pick the exact category so pie charts and summary cards calculate shares accurately.</li>
            <li>• Note who paid so roommates can review shared spending easily in <strong>All Expenses</strong>.</li>
            <li>• Changes persist automatically in your browser&apos;s local storage.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
