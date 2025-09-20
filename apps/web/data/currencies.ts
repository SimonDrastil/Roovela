export type CurrencyCode = 'EUR' | 'GBP' | 'CHF' | 'CZK' | 'SEK' | 'NOK' | 'PLN';

export const currencySymbols: Record<CurrencyCode, string> = {
  EUR: '€',
  GBP: '£',
  CHF: 'CHF',
  CZK: 'Kč',
  SEK: 'kr',
  NOK: 'kr',
  PLN: 'zł'
};

export const fxRates: Record<CurrencyCode, number> = {
  EUR: 1,
  GBP: 0.86,
  CHF: 0.96,
  CZK: 24.3,
  SEK: 11.4,
  NOK: 11.2,
  PLN: 4.34
};

export function formatCurrency(amountEur: number, currency: CurrencyCode) {
  const rate = fxRates[currency] ?? 1;
  const converted = amountEur * rate;
  return `${currencySymbols[currency]}${converted.toLocaleString('en-US', {
    maximumFractionDigits: currency === 'EUR' || currency === 'GBP' ? 0 : 0
  })}`;
}
