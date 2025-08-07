import { Car, Home as HomeIcon, ShoppingBag, Utensils, Ticket, HeartPulse, MoreHorizontal } from "lucide-react";
import type { ExpenseCategory } from "./types";

export const CATEGORIES: ExpenseCategory[] = [
  { value: "food", label: "Food", icon: Utensils },
  { value: "transport", label: "Transport", icon: Car },
  { value: "housing", label: "Housing", icon: HomeIcon },
  { value: "shopping", label: "Shopping", icon: ShoppingBag },
  { value: "entertainment", label: "Entertainment", icon: Ticket },
  { value: "health", label: "Health", icon: HeartPulse },
  { value: "other", label: "Other", icon: MoreHorizontal },
];
