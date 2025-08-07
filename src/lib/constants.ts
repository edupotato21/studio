
import { Car, Home as HomeIcon, ShoppingBag, Utensils, Ticket, HeartPulse, MoreHorizontal } from "lucide-react";
import type { ExpenseCategory, Translations } from "./types";

export const CATEGORIES = (t: Translations): ExpenseCategory[] => [
  { value: "food", label: t.categories.food, icon: Utensils },
  { value: "transport", label: t.categories.transport, icon: Car },
  { value: "housing", label: t.categories.housing, icon: HomeIcon },
  { value: "shopping", label: t.categories.shopping, icon: ShoppingBag },
  { value: "entertainment", label: t.categories.entertainment, icon: Ticket },
  { value: "health", label: t.categories.health, icon: HeartPulse },
  { value: "other", label: t.categories.other, icon: MoreHorizontal },
];

export const CURRENCIES = [
  { value: "USD", label: "USD - US Dollar" },
  { value: "EUR", label: "EUR - Euro" },
  { value: "JPY", label: "JPY - Japanese Yen" },
  { value: "GBP", label: "GBP - British Pound" },
  { value: "MXN", label: "MXN - Mexican Peso" },
];
