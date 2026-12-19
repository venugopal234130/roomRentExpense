import { createContext, useState, useEffect, useCallback, useMemo } from 'react';
import { mockExpenses } from '../data/mockExpenses';
import { calculateSummaryTotals } from '../utils/calculations';

export const ExpenseContext = createContext(null);

const EXPENSES_STORAGE_KEY = 'roomledger_expenses_v1';

const loadInitialExpenses = () => {
  try {
    const saved = localStorage.getItem(EXPENSES_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Fallback to mock data if storage is unavailable or corrupt
  }
  return mockExpenses;
};

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState(loadInitialExpenses);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(EXPENSES_STORAGE_KEY, JSON.stringify(expenses));
    } catch {
      // Ignore storage quota errors in mock mode
    }
  }, [expenses]);

  const addExpense = useCallback((expenseData) => {
    const newExpense = {
      ...expenseData,
      id: `exp-${Date.now()}`,
      amount: Number(expenseData.amount),
    };
    setExpenses((prev) => [newExpense, ...prev]);
    return newExpense;
  }, []);

  const updateExpense = useCallback((id, updatedData) => {
    setExpenses((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              ...updatedData,
              id,
              amount: Number(updatedData.amount),
            }
          : item
      )
    );
  }, []);

  const deleteExpense = useCallback((id) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const resetDemoData = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      setExpenses(mockExpenses);
      setIsLoading(false);
    }, 300);
  }, []);

  const getExpenseById = useCallback(
    (id) => expenses.find((item) => item.id === id) || null,
    [expenses]
  );

  const summary = useMemo(() => calculateSummaryTotals(expenses), [expenses]);

  const value = useMemo(
    () => ({
      expenses,
      summary,
      isLoading,
      addExpense,
      updateExpense,
      deleteExpense,
      getExpenseById,
      resetDemoData,
    }),
    [expenses, summary, isLoading, addExpense, updateExpense, deleteExpense, getExpenseById, resetDemoData]
  );

  return (
    <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>
  );
};
