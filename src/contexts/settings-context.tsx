
"use client";

import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import type { Translations } from '@/lib/types';
import en from '@/locales/en.json';
import es from '@/locales/es.json';


type Theme = 'light' | 'dark' | 'system';
type Language = 'en' | 'es';

const locales: Record<Language, Translations> = { en, es };

interface Settings {
  theme: Theme;
  currency: string;
  language: Language;
}

interface SettingsContextValue {
  settings: Settings;
  setSettings: React.Dispatch<React.SetStateAction<Settings>>;
  setTheme: (theme: Theme) => void;
  setCurrency: (currency: string) => void;
  setLanguage: (language: Language) => void;
  t: Translations;
}

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Settings>({
    theme: 'system',
    currency: 'USD',
    language: 'en',
  });

  useEffect(() => {
    const storedSettings = localStorage.getItem('app-settings');
    if (storedSettings) {
      const parsedSettings = JSON.parse(storedSettings);
      const userLang = navigator.language.split('-')[0];
      if (!parsedSettings.language && (userLang === 'es' || userLang === 'en')) {
         parsedSettings.language = userLang;
      }
      setSettings(prev => ({...prev, ...parsedSettings}));
    } else {
        const userLang = navigator.language.split('-')[0];
        if (userLang === 'es' || userLang === 'en') {
            setSettings(s => ({ ...s, language: userLang }));
        }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('app-settings', JSON.stringify(settings));
    
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');

    if (settings.theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      root.classList.add(systemTheme);
    } else {
      root.classList.add(settings.theme);
    }
    
    document.documentElement.lang = settings.language;

  }, [settings]);

  const setTheme = (theme: Theme) => {
    setSettings(s => ({ ...s, theme }));
  };

  const setCurrency = (currency: string) => {
    setSettings(s => ({ ...s, currency }));
  };

  const setLanguage = (language: Language) => {
    setSettings(s => ({ ...s, language }));
  };

  const t = useMemo(() => {
    return locales[settings.language];
  }, [settings.language]);

  const value = useMemo(() => ({
    settings,
    setSettings,
    setTheme,
    setCurrency,
    setLanguage,
    t
  }), [settings, t]);

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
