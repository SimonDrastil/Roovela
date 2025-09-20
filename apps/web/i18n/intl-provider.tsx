'use client';

import { createContext, ReactNode, useContext, useMemo, useState } from 'react';
import en from './locales/en.json';
import de from './locales/de.json';
import fr from './locales/fr.json';
import es from './locales/es.json';
import it from './locales/it.json';
import cs from './locales/cs.json';

type Locale = 'en' | 'de' | 'fr' | 'es' | 'it' | 'cs';

type Messages = Record<string, any>;

const messagesByLocale: Record<Locale, Messages> = {
  en,
  de,
  fr,
  es,
  it,
  cs
};

type IntlContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (path: string) => string;
  messages: Messages;
};

const IntlContext = createContext<IntlContextValue | undefined>(undefined);

function resolvePath(messages: Messages, path: string): string {
  return path.split('.').reduce((acc: unknown, key) => {
    if (typeof acc === 'object' && acc !== null && key in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, messages) as string;
}

export function IntlProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en');

  const value = useMemo<IntlContextValue>(() => {
    const messages = messagesByLocale[locale];
    return {
      locale,
      setLocale,
      messages,
      t: (path: string) => resolvePath(messages, path) ?? path
    };
  }, [locale]);

  return <IntlContext.Provider value={value}>{children}</IntlContext.Provider>;
}

export function useI18n() {
  const context = useContext(IntlContext);
  if (!context) {
    throw new Error('useI18n must be used within IntlProvider');
  }
  return context;
}
