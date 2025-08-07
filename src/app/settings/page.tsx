
"use client";

import { useSettings } from "@/contexts/settings-context";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { AppLayout } from "@/components/app-layout";
import { CURRENCIES } from "@/lib/constants";

export default function SettingsPage() {
  const { settings, setTheme, setCurrency, setLanguage, t } = useSettings();

  return (
    <AppLayout>
      <main className="container mx-auto p-4 md:p-8">
        <Card className="border-none shadow-lg bg-white/60 dark:bg-black/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">{t.settings.title}</CardTitle>
            <CardDescription>
              {t.settings.description}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="theme">{t.settings.theme.label}</Label>
              <Select
                value={settings.theme}
                onValueChange={(value) => setTheme(value as any)}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder={t.settings.theme.select} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">{t.settings.theme.light}</SelectItem>
                  <SelectItem value="dark">{t.settings.theme.dark}</SelectItem>
                  <SelectItem value="system">{t.settings.theme.system}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="currency">{t.settings.currency.label}</Label>
              <Select
                value={settings.currency}
                onValueChange={(value) => setCurrency(value)}
              >
                <SelectTrigger className="w-[280px]">
                  <SelectValue placeholder={t.settings.currency.select} />
                </SelectTrigger>
                <SelectContent>
                  {CURRENCIES.map((currency) => (
                    <SelectItem key={currency.value} value={currency.value}>
                      {currency.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="language">{t.settings.language.label}</Label>
              <Select
                value={settings.language}
                onValueChange={(value) => setLanguage(value as any)}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder={t.settings.language.select} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="es">Español</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </main>
    </AppLayout>
  );
}
