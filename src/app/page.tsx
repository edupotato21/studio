
"use client";

import { useState, useMemo } from "react";
import {
  MoreHorizontal,
  Pencil,
  PlusCircle,
  Trash2,
} from "lucide-react";
import { format } from "date-fns";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Pie, PieChart, Cell } from "recharts";
import { es, enUS } from 'date-fns/locale';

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
import { Badge } from "@/components/ui/badge";
import { AppLayout } from "@/components/app-layout";
import { useSettings } from "@/contexts/settings-context";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const mockExpenses: Expense[] = [
  {
    id: "1",
    name: "Groceries",
    amount: 75.5,
    category: "food",
    date: new Date(),
  },
  {
    id: "2",
    name: "Gasoline",
    amount: 40.0,
    category: "transport",
    date: new Date(),
  },
  {
    id: "3",
    name: "Movie Tickets",
    amount: 30.0,
    category: "entertainment",
    date: new Date(2024, 6, 18),
  },
  {
    id: "4",
    name: "Rent",
    amount: 800.0,
    category: "housing",
    date: new Date(2024, 6, 1),
  },
  {
    id: "5",
    name: "New shoes",
    amount: 120.0,
    category: "shopping",
    date: new Date(2024, 6, 15),
  },
   {
    id: "6",
    name: "Pharmacy",
    amount: 25.0,
    category: "health",
    date: new Date(2024, 6, 10),
  },
];

const CHART_COLORS = ["#1f77b4", "#ff7f0e", "#2ca02c", "#d62728", "#9467bd", "#8c564b", "#e377c2"];


export default function HomePage() {
  const [expenses, setExpenses] = useState<Expense[]>(mockExpenses);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const { settings, t } = useSettings();
  const [nameFilter, setNameFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");


  const {
    sortedExpenses,
    totalMonthlyExpense,
    expensesByCategory,
    expensesByCategoryChartData
  } = useMemo(() => {
    let filteredExpenses = [...expenses];

    if (nameFilter) {
      filteredExpenses = filteredExpenses.filter(expense =>
        expense.name.toLowerCase().includes(nameFilter.toLowerCase())
      );
    }

    if (categoryFilter && categoryFilter !== "all") {
      filteredExpenses = filteredExpenses.filter(expense =>
        expense.category === categoryFilter
      );
    }
    
    const sorted = filteredExpenses.sort((a, b) => b.date.getTime() - a.date.getTime());
    
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const monthlyTotal = [...expenses]
      .filter(exp => exp.date.getMonth() === currentMonth && exp.date.getFullYear() === currentYear)
      .reduce((sum, exp) => sum + exp.amount, 0);

    const byCategory = [...expenses].reduce((acc, expense) => {
      const category = expense.category;
      if (!acc[category]) {
        acc[category] = 0;
      }
      acc[category] += expense.amount;
      return acc;
    }, {} as Record<string, number>);
    
    const localCategories = CATEGORIES(t);
    const chartData = Object.entries(byCategory).map(([category, amount]) => ({
        name: localCategories.find(c => c.value === category)?.label || t.categories.other,
        value: amount
    }));

    return {
      sortedExpenses: sorted,
      totalMonthlyExpense: monthlyTotal,
      expensesByCategory: byCategory,
      expensesByCategoryChartData: chartData
    };
  }, [expenses, nameFilter, categoryFilter, t]);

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
    return CATEGORIES(t).find((c) => c.value === value);
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: settings.currency,
    }).format(amount);
  };

  const formatDate = (date: Date) => {
    return format(date, "PPP", {
      locale: settings.language === 'es' ? es : enUS
    });
  }

  return (
    <AppLayout>
      <main className="container mx-auto p-4 md:p-8 space-y-8">
        {/* Dashboard Summary */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="border-none shadow-lg bg-white/60 dark:bg-black/60 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t.dashboard.totalMonthlyExpense.title}</CardTitle>
              <span className="text-muted-foreground">$</span>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(totalMonthlyExpense)}</div>
              <p className="text-xs text-muted-foreground">{t.dashboard.totalMonthlyExpense.description}</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid gap-8 md:grid-cols-2">
            <Card className="border-none shadow-lg bg-white/60 dark:bg-black/60 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle>{t.dashboard.charts.byCategory.title}</CardTitle>
                    <CardDescription>{t.dashboard.charts.byCategory.description}</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={{}} className="h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={expensesByCategoryChartData} margin={{ top: 20, right: 20, bottom: 5, left: 0 }}>
                                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                                <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `${formatCurrency(value as number).split('.')[0]}`} />
                                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                                <Bar dataKey="value" fill="var(--color-primary)" radius={4} />
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>
             <Card className="border-none shadow-lg bg-white/60 dark:bg-black/60 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle>{t.dashboard.charts.breakdown.title}</CardTitle>
                    <CardDescription>{t.dashboard.charts.breakdown.description}</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={{}} className="h-[250px] w-full">
                         <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={expensesByCategoryChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                                {
                                    expensesByCategoryChartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                                    ))
                                }
                                </Pie>
                                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                            </PieChart>
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>
        </div>


        {/* Expenses Table */}
        <Card className="border-none shadow-lg bg-white/60 dark:bg-black/60 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="font-headline text-2xl">
                {t.expenses.title}
              </CardTitle>
              <CardDescription>
                {t.expenses.description}
              </CardDescription>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={handleAddClick} className="flex gap-2">
                  <PlusCircle size={20} />
                  <span>{t.expenses.add}</span>
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle className="font-headline">
                    {editingExpense ? t.expenses.edit : t.expenses.addNew}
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
            <div className="flex items-center gap-4 mb-4">
              <Input
                placeholder={t.expenses.filter.name}
                value={nameFilter}
                onChange={(e) => setNameFilter(e.target.value)}
                className="max-w-sm"
              />
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder={t.expenses.filter.allCategories} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t.expenses.filter.allCategories}</SelectItem>
                  {CATEGORIES(t).map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {sortedExpenses.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t.expenses.table.name}</TableHead>
                    <TableHead>{t.expenses.table.amount}</TableHead>
                    <TableHead>{t.expenses.table.category}</TableHead>
                    <TableHead>{t.expenses.table.date}</TableHead>
                    <TableHead className="text-right">{t.expenses.table.actions}</TableHead>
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
                          {formatDate(expense.date)}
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
                                  {t.expenses.deleteDialog.title}
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                  {t.expenses.deleteDialog.description}
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>{t.expenses.deleteDialog.cancel}</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDelete(expense.id)}
                                >
                                  {t.expenses.deleteDialog.delete}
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
                <p className="text-muted-foreground mb-4">{t.expenses.noMatch}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </AppLayout>
  );
}
