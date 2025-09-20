'use client';

import Link from 'next/link';
import { ReactNode } from 'react';
import { LanguageSwitcher } from './topbar/language-switcher';
import { CurrencySwitcher } from './topbar/currency-switcher';
import { useI18n } from '@/i18n';

export function Shell({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  return (
    <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 pb-10 pt-6">
      <header className="sticky top-0 z-50 flex items-center justify-between rounded-full border border-white/40 bg-white/70 px-6 py-3 shadow-glass backdrop-blur-lg">
        <Link href="/" className="flex items-center gap-3 text-lg font-semibold">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">R</span>
          <span className="hidden sm:block">Roovela</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium text-gray-600">
          <Link href="/buy" className="hover:text-black">
            {t('nav.buy')}
          </Link>
          <Link href="/rent" className="hover:text-black">
            {t('nav.rent')}
          </Link>
          <Link href="/saved" className="hover:text-black">
            {t('nav.saved')}
          </Link>
          <Link href="/dashboard" className="hover:text-black">
            {t('nav.dashboard')}
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <CurrencySwitcher />
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="rounded-3xl border border-white/30 bg-white/60 px-6 py-4 text-sm text-gray-600">
        © {new Date().getFullYear()} Roovela. Homes without borders.
      </footer>
    </div>
  );
}
