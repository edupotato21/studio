
import type { LucideIcon } from 'lucide-react';
import type en from '@/locales/en.json';

export type Translations = typeof en;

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
