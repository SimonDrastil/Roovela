'use client';

import { useI18n } from '@/i18n';

const languages = [
  { value: 'en', label: 'EN' },
  { value: 'de', label: 'DE' },
  { value: 'fr', label: 'FR' },
  { value: 'es', label: 'ES' },
  { value: 'it', label: 'IT' },
  { value: 'cs', label: 'CS' }
] as const;

export function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();

  return (
    <div className="flex items-center gap-1 rounded-full border border-white/30 bg-white/70 px-1 py-1 text-xs shadow-glass">
      {languages.map((language) => (
        <button
          key={language.value}
          type="button"
          onClick={() => setLocale(language.value)}
          className={`rounded-full px-2 py-1 font-semibold transition ${
            locale === language.value ? 'bg-black text-white' : 'text-gray-600 hover:bg-white'
          }`}
        >
          {language.label}
        </button>
      ))}
    </div>
  );
}
