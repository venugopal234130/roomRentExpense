import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Plus, ReceiptText, IndianRupee, RotateCcw } from 'lucide-react';
import { useExpenses } from '../hooks/useExpenses';
import { formatCurrency } from '../utils/formatCurrency';
import { ExpenseFilters } from '../components/expenses/ExpenseFilters';
import { ExpenseTable } from '../components/expenses/ExpenseTable';
import { ExpenseDetails } from '../components/expenses/ExpenseDetails';
import { ExpenseForm } from '../components/expenses/ExpenseForm';
import { Modal } from '../components/common/Modal';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { Button } from '../components/common/Button';

const INITIAL_FILTERS = {
  search: '',
  category: '',
  paymentMethod: '',
  date: '',
  sortBy: 'date-desc',
};

const PAGE_SIZE = 8;

export const AllExpenses = () => {
  const { expenses, updateExpense, deleteExpense, resetDemoData } = useExpenses();
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [currentPage, setCurrentPage] = useState(1);

  const [viewingExpense, setViewingExpense] = useState(null);
  const [editingExpense, setEditingExpense] = useState(null);
  const [deletingExpense, setDeletingExpense] = useState(null);

  const hasActiveFilters = Boolean(
    filters.search ||
      filters.category ||
      filters.paymentMethod ||
      filters.date ||
      filters.sortBy !== 'date-desc'
  );

  const filteredExpenses = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    const filtered = expenses.filter((item) => {
      if (query) {
        const matchTitle = item.title.toLowerCase().includes(query);
        const matchPaidBy = item.paidBy.toLowerCase().includes(query);
        const matchDesc = (item.description || '').toLowerCase().includes(query);
        if (!matchTitle && !matchPaidBy && !matchDesc) return false;
      }
      if (filters.category && item.category !== filters.category) return false;
      if (filters.paymentMethod && item.paymentMethod !== filters.paymentMethod) {
        return false;
      }
      if (filters.date && item.date !== filters.date) return false;
      return true;
    });

    return filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'date-asc':
          return a.date.localeCompare(b.date);
        case 'amount-desc':
          return Number(b.amount) - Number(a.amount);
        case 'amount-asc':
          return Number(a.amount) - Number(b.amount);
        case 'date-desc':
        default:
          return b.date.localeCompare(a.date) || b.id.localeCompare(a.id);
      }
    });
  }, [expenses, filters]);

  const totalFilteredAmount = useMemo(
    () => filteredExpenses.reduce((sum, e) => sum + Number(e.amount || 0), 0),
    [filteredExpenses]
  );

  const totalPages = Math.max(1, Math.ceil(filteredExpenses.length / PAGE_SIZE));

  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedExpenses = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredExpenses.slice(start, start + PAGE_SIZE);
  }, [filteredExpenses, currentPage]);

  const handleSortToggle = (field) => {
    setFilters((prev) => {
      if (field === 'date') {
        return { ...prev, sortBy: prev.sortBy === 'date-desc' ? 'date-asc' : 'date-desc' };
      }
      return {
        ...prev,
        sortBy: prev.sortBy === 'amount-desc' ? 'amount-asc' : 'amount-desc',
      };
    });
  };

  const handleUpdate = (updatedData) => {
    if (!editingExpense) return;
    updateExpense(editingExpense.id, updatedData);
    toast.success(`Updated "${updatedData.title}" successfully!`);
    setEditingExpense(null);
  };

  const handleConfirmDelete = () => {
    if (!deletingExpense) return;
    deleteExpense(deletingExpense.id);
    toast.success(`Deleted "${deletingExpense.title}".`);
    setDeletingExpense(null);
  };

  const handleRestoreDemo = () => {
    resetDemoData();
    toast.info('Demo expenses restored.');
  };

  return (
    <div className="space-y-6">
      {/* Page Header Summary Strip */}
      <div className="card p-5 sm:p-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            All Expenses
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage, inspect, update, or remove all recorded room rent and utility bills.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2.5 rounded-xl bg-slate-50 border border-slate-200/75 px-3.5 py-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <ReceiptText className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                Count
              </p>
              <p className="text-sm font-bold text-slate-900">
                {filteredExpenses.length}
                {filteredExpenses.length !== expenses.length
                  ? ` / ${expenses.length}`
                  : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200/75 px-3.5 py-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
              <IndianRupee className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-emerald-600">
                Total Spent
              </p>
              <p className="text-sm font-bold text-emerald-900">
                {formatCurrency(totalFilteredAmount)}
              </p>
            </div>
          </div>

          {expenses.length === 0 && (
            <Button variant="secondary" icon={RotateCcw} onClick={handleRestoreDemo}>
              Restore Demo Data
            </Button>
          )}

          <Link to="/add-expense" className="btn-primary">
            <Plus className="h-4 w-4" />
            Add Expense
          </Link>
        </div>
      </div>

      {/* Filters */}
      <ExpenseFilters
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(INITIAL_FILTERS)}
        hasActiveFilters={hasActiveFilters}
      />

      {/* Table */}
      <ExpenseTable
        expenses={paginatedExpenses}
        totalFilteredAmount={totalFilteredAmount}
        totalFilteredCount={filteredExpenses.length}
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={PAGE_SIZE}
        sortBy={filters.sortBy}
        onSortToggle={handleSortToggle}
        onPageChange={setCurrentPage}
        onView={(exp) => setViewingExpense(exp)}
        onEdit={(exp) => setEditingExpense(exp)}
        onDelete={(exp) => setDeletingExpense(exp)}
      />

      {/* View Expense Modal */}
      <Modal
        isOpen={Boolean(viewingExpense)}
        onClose={() => setViewingExpense(null)}
        title="Expense Details"
        subtitle="Full summary of this recorded transaction"
        maxWidth="md"
      >
        <ExpenseDetails
          expense={viewingExpense}
          onBack={() => setViewingExpense(null)}
          onEdit={(exp) => {
            setViewingExpense(null);
            setEditingExpense(exp);
          }}
        />
      </Modal>

      {/* Edit Expense Modal */}
      <Modal
        isOpen={Boolean(editingExpense)}
        onClose={() => setEditingExpense(null)}
        title="Edit Expense"
        subtitle="Update details below to refresh all totals and charts"
        maxWidth="lg"
      >
        <ExpenseForm
          initialData={editingExpense}
          onSubmit={handleUpdate}
          onCancel={() => setEditingExpense(null)}
          isEditing
          resetOnSubmit={false}
          submitLabel="Update Expense"
        />
      </Modal>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={Boolean(deletingExpense)}
        onClose={() => setDeletingExpense(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Expense"
        message={
          deletingExpense
            ? `Are you sure you want to delete "${deletingExpense.title}" (${formatCurrency(deletingExpense.amount)})? This will immediately recalculate your dashboard totals.`
            : ''
        }
        confirmLabel="Yes, Delete"
        cancelLabel="Cancel"
      />
    </div>
  );
};
