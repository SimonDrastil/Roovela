'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CurrencyCode } from '@/data/currencies';

type CurrencyState = {
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
};

export const useCurrency = create<CurrencyState>()(
  persist(
    (set) => ({
      currency: 'EUR',
      setCurrency: (currency) => set({ currency })
    }),
    { name: 'roovela-currency' }
  )
);
