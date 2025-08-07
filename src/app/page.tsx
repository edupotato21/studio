"use client";

import { useState, useMemo } from "react";
import {
  Car,
  Home as HomeIcon,
  MoreHorizontal,
  Pencil,
  PlusCircle,
  ShoppingBag,
  Trash2,
  Ticket,
  Utensils,
  HeartPulse,
} from "lucide-react";

import type { Expense } from "@/lib/types";
import { CATEGORIES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { ExpenseForm, type ExpenseFormValues } from "@/components/expense-form";
import { Header } from "@/components/header";
import { Badge } from "@/components/ui/badge";
import { AppLayout } from "@/components/app-layout";
import { useSettings } from "@/contexts/settings-context";


const mockExpenses: Expense[] = [
  {
    id: "1",
    name: "Groceries",
    amount: 75.5,
    category: "food",
    date: new Date(2024, 6, 20),
  },
  {
    id: "2",
    name: "Gasoline",
    amount: 40.0,
    category: "transport",
    date: new Date(2024, 6, 19),
  },
  {
    id: "3",
    name: "Movie Tickets",
    amount: 30.0,
    category: "entertainment",
    date: new Date(2024, 6, 18),
  },
];

export default function HomePage() {
  const [expenses, setExpenses] = useState<Expense[]>(mockExpenses);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const { settings } = useSettings();

  const sortedExpenses = useMemo(
    () => expenses.sort((a, b) => b.date.getTime() - a.date.getTime()),
    [expenses]
  );

  const handleAddClick = () => {
    setEditingExpense(null);
    setIsDialogOpen(true);
  };

  const handleEditClick = (expense: Expense) => {
    setEditingExpense(expense);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  const handleSubmit = (data: ExpenseFormValues) => {
    if (editingExpense) {
      setExpenses(
        expenses.map((exp) =>
          exp.id === editingExpense.id ? { ...exp, ...data } : exp
        )
      );
    } else {
      setExpenses([
        { id: crypto.randomUUID(), ...data },
        ...expenses,
      ]);
    }
    setIsDialogOpen(false);
    setEditingExpense(null);
  };
  
  const getCategory = (value: string) => {
    return CATEGORIES.find((c) => c.value === value);
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: settings.currency,
    }).format(amount);
  };

  return (
    <AppLayout>
      <main className="container mx-auto p-4 md:p-8">
        <Card className="border-none shadow-lg bg-white/60 dark:bg-black/60 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="font-headline text-2xl">
                My Expenses
              </CardTitle>
              <CardDescription>
                A list of your recent expenses.
              </CardDescription>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={handleAddClick} className="flex gap-2">
                  <PlusCircle size={20} />
                  <span>Add Expense</span>
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle className="font-headline">
                    {editingExpense ? "Edit Expense" : "Add New Expense"}
                  </DialogTitle>
                </DialogHeader>
                <ExpenseForm
                  onSubmit={handleSubmit}
                  expense={editingExpense}
                  onCancel={() => setIsDialogOpen(false)}
                />
              </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent>
            {sortedExpenses.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedExpenses.map((expense) => {
                    const category = getCategory(expense.category);
                    const Icon = category?.icon || MoreHorizontal;
                    return (
                      <TableRow key={expense.id}>
                        <TableCell className="font-medium">
                          {expense.name}
                        </TableCell>
                        <TableCell>{formatCurrency(expense.amount)}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="flex items-center gap-2 w-fit">
                            <Icon size={16} className="text-accent"/>
                            {category?.label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {expense.date.toLocaleDateString()}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEditClick(expense)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>

                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>
                                  Are you sure?
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                  This action cannot be undone. This will
                                  permanently delete your expense.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDelete(expense.id)}
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-16">
                <p className="text-muted-foreground mb-4">No expenses yet. Add your first one!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </AppLayout>
  );
}
