'use client';

import { useCurrency } from '@/features/currency/store';
import type { CurrencyCode } from '@/data/currencies';

const currencies: CurrencyCode[] = ['EUR', 'GBP', 'CHF', 'CZK', 'SEK', 'NOK', 'PLN'];

export function CurrencySwitcher() {
  const { currency, setCurrency } = useCurrency();

  return (
    <select
      value={currency}
      onChange={(event) => setCurrency(event.target.value as CurrencyCode)}
      className="rounded-full border border-white/30 bg-white/80 px-3 py-1 text-sm shadow-glass"
      aria-label="Select currency"
    >
      {currencies.map((code) => (
        <option key={code} value={code}>
          {code}
        </option>
      ))}
    </select>
  );
}
