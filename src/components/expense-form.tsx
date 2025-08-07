
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CATEGORIES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { Expense } from "@/lib/types";
import { useSettings } from "@/contexts/settings-context";
import { es, enUS } from 'date-fns/locale';

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  amount: z.coerce.number().positive("Amount must be a positive number."),
  category: z.string().min(1, "Please select a category."),
  date: z.date(),
});

export type ExpenseFormValues = z.infer<typeof formSchema>;

interface ExpenseFormProps {
  onSubmit: (data: ExpenseFormValues) => void;
  expense?: Expense | null;
  onCancel: () => void;
}

export function ExpenseForm({
  onSubmit,
  expense,
  onCancel,
}: ExpenseFormProps) {
  const { settings, t } = useSettings();
  const form = useForm<ExpenseFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: expense?.name || "",
      amount: expense?.amount || 0,
      category: expense?.category || "",
      date: expense?.date || new Date(),
    },
  });
  
  const formTranslations = t.expenses.form;
  const validationMessages = t.validation;

  const dynamicFormSchema = z.object({
      name: z.string().min(2, validationMessages.name.minLength),
      amount: z.coerce.number().positive(validationMessages.amount.positive),
      category: z.string().min(1, validationMessages.category.required),
      date: z.date(),
  });
  
  form.resolver = zodResolver(dynamicFormSchema);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{formTranslations.name.label}</FormLabel>
              <FormControl>
                <Input placeholder={formTranslations.name.placeholder} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="amount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{formTranslations.amount.label}</FormLabel>
                <FormControl>
                  <Input type="number" placeholder={formTranslations.amount.placeholder} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{formTranslations.category.label}</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder={formTranslations.category.placeholder} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {CATEGORIES(t).map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        <div className="flex items-center gap-2">
                          <cat.icon className="h-4 w-4" />
                          {cat.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="date"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>{formTranslations.date.label}</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !field.value && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {field.value ? (
                        format(field.value, "PPP", {
                          locale: settings.language === 'es' ? es : enUS
                        })
                      ) : (
                        <span>{formTranslations.date.placeholder}</span>
                      )}
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    initialFocus
                    locale={settings.language === 'es' ? es : enUS}
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end gap-2 pt-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            {formTranslations.cancel}
          </Button>
          <Button type="submit">
            {expense ? formTranslations.save : formTranslations.add}
          </Button>
        </div>
      </form>
    </Form>
  );
}
