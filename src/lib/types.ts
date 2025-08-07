import type { LucideIcon } from 'lucide-react';

export type ExpenseCategory = {
  value: string;
  label: string;
  icon: LucideIcon;
};

export type Expense = {
  id: string;
  name: string;
  amount: number;
  category: string;
  date: Date;
};
