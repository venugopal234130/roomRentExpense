import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
  FileText,
  Tag,
  IndianRupee,
  Calendar,
  CreditCard,
  User,
  RotateCcw,
  Check,
  X,
} from 'lucide-react';
import {
  EXPENSE_CATEGORIES,
  PAYMENT_METHODS,
  ROOMMATES,
} from '../../data/mockExpenses';
import { Input } from '../common/Input';
import { Select } from '../common/Select';
import { Button } from '../common/Button';

const getDefaultValues = (initialData) => ({
  title: initialData?.title || '',
  category: initialData?.category || '',
  amount: initialData?.amount ?? '',
  date: initialData?.date || new Date().toISOString().split('T')[0],
  paymentMethod: initialData?.paymentMethod || '',
  paidBy: initialData?.paidBy || ROOMMATES[0],
  description: initialData?.description || '',
});

export const ExpenseForm = ({
  initialData = null,
  onSubmit,
  onCancel,
  submitLabel,
  isEditing = false,
  resetOnSubmit = true,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: getDefaultValues(initialData),
  });

  useEffect(() => {
    reset(getDefaultValues(initialData));
  }, [initialData, reset]);

  const handleFormSubmit = async (data) => {
    const cleaned = {
      title: data.title.trim(),
      category: data.category,
      amount: Number(data.amount),
      date: data.date,
      paymentMethod: data.paymentMethod,
      paidBy: data.paidBy.trim(),
      description: data.description.trim(),
    };

    await onSubmit?.(cleaned);
    if (resetOnSubmit && !isEditing) {
      reset(getDefaultValues(null));
    }
  };

  const handleReset = () => {
    reset(getDefaultValues(initialData));
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="space-y-5"
      noValidate
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input
            label="Expense Title"
            placeholder="e.g. December Room Rent or BESCOM Electricity Bill"
            icon={FileText}
            required
            error={errors.title?.message}
            {...register('title', {
              required: 'Expense title is required.',
              minLength: {
                value: 3,
                message: 'Title must be at least 3 characters.',
              },
              maxLength: {
                value: 100,
                message: 'Title cannot exceed 100 characters.',
              },
            })}
          />
        </div>

        <Select
          label="Expense Category"
          placeholder="Select category"
          options={EXPENSE_CATEGORIES}
          icon={Tag}
          required
          error={errors.category?.message}
          {...register('category', {
            required: 'Please select an expense category.',
          })}
        />

        <Input
          label="Amount (₹)"
          type="number"
          step="0.01"
          min="1"
          placeholder="e.g. 24000"
          icon={IndianRupee}
          required
          error={errors.amount?.message}
          {...register('amount', {
            required: 'Amount is required.',
            validate: (val) => {
              const num = Number(val);
              if (Number.isNaN(num) || num <= 0) {
                return 'Amount must be greater than ₹0.';
              }
              if (num > 10000000) {
                return 'Amount seems too large. Please verify.';
              }
              return true;
            },
          })}
        />

        <Input
          label="Expense Date"
          type="date"
          icon={Calendar}
          required
          error={errors.date?.message}
          {...register('date', {
            required: 'Expense date is required.',
          })}
        />

        <Select
          label="Payment Method"
          placeholder="Select payment method"
          options={PAYMENT_METHODS}
          icon={CreditCard}
          required
          error={errors.paymentMethod?.message}
          {...register('paymentMethod', {
            required: 'Please select a payment method.',
          })}
        />

        <div className="sm:col-span-2">
          <Input
            label="Paid By"
            placeholder="Name of roommate who paid"
            icon={User}
            list="roommate-suggestions"
            required
            error={errors.paidBy?.message}
            helperText="Pick a roommate suggestion or type any name."
            {...register('paidBy', {
              required: 'Please enter who paid for this expense.',
              minLength: {
                value: 2,
                message: 'Name must be at least 2 characters.',
              },
            })}
          />
          <datalist id="roommate-suggestions">
            {ROOMMATES.map((name) => (
              <option key={name} value={name} />
            ))}
          </datalist>
        </div>

        <div className="sm:col-span-2 space-y-1.5">
          <label
            htmlFor="expense-description"
            className="block text-sm font-medium text-slate-700"
          >
            Description <span className="text-xs font-normal text-slate-400">(Optional)</span>
          </label>
          <textarea
            id="expense-description"
            rows={3}
            placeholder="Add bill cycle details, split notes, or landlord reference..."
            className={`input-base resize-none ${errors.description ? 'input-error' : ''}`}
            {...register('description', {
              maxLength: {
                value: 400,
                message: 'Description cannot exceed 400 characters.',
              },
            })}
          />
          {errors.description && (
            <p className="text-xs font-medium text-rose-600">
              {errors.description.message}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
        {onCancel && (
          <Button type="button" variant="secondary" icon={X} onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button
          type="button"
          variant="ghost"
          icon={RotateCcw}
          onClick={handleReset}
        >
          Reset
        </Button>
        <Button
          type="submit"
          variant={isEditing ? 'emerald' : 'primary'}
          icon={Check}
          isLoading={isSubmitting}
        >
          {submitLabel || (isEditing ? 'Save Changes' : 'Add Expense')}
        </Button>
      </div>
    </form>
  );
};
