import { useContext } from 'react';
import { ExpenseContext } from '../context/ExpenseContext';

export const useExpenses = () => {
  const ctx = useContext(ExpenseContext);
  if (!ctx) {
    throw new Error('useExpenses must be used within an ExpenseProvider');
  }
  return ctx;
};
