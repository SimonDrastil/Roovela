'use client';

import { useMemo } from 'react';
import { useSearchState } from '../state';
import { useI18n } from '@/i18n';
import { Card, Button } from '@roovela/ui';

const propertyTypes = ['house', 'apartment', 'condo', 'townhouse', 'land', 'multi-family'] as const;
const tenures = ['sale', 'rent'] as const;

export function FilterPanel() {
  const { filters, setFilters, resetPolygon } = useSearchState();
  const { t } = useI18n();

  const activeFilters = useMemo(() => {
    return Object.entries(filters).filter(([, value]) => value !== undefined && value !== null && value !== '');
  }, [filters]);

  return (
    <Card frosted className="flex flex-col gap-4 p-4">
      <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-wide text-gray-500">
        {activeFilters.length === 0 ? 'Filters' : activeFilters.length + ' active filters'}
      </div>
      <div className="grid grid-cols-2 gap-3 text-sm md:grid-cols-3">
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium uppercase text-gray-500">{t('filters.price')} min</span>
          <input
            type="number"
            min={0}
            value={filters.priceMin ?? ''}
            onChange={(event) => setFilters({ priceMin: event.target.value ? Number(event.target.value) : undefined })}
            className="rounded-2xl border border-white/30 bg-white/70 px-3 py-2 shadow-glass"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium uppercase text-gray-500">{t('filters.price')} max</span>
          <input
            type="number"
            min={0}
            value={filters.priceMax ?? ''}
            onChange={(event) => setFilters({ priceMax: event.target.value ? Number(event.target.value) : undefined })}
            className="rounded-2xl border border-white/30 bg-white/70 px-3 py-2 shadow-glass"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium uppercase text-gray-500">{t('filters.beds')}</span>
          <input
            type="number"
            min={0}
            value={filters.beds ?? ''}
            onChange={(event) => setFilters({ beds: event.target.value ? Number(event.target.value) : undefined })}
            className="rounded-2xl border border-white/30 bg-white/70 px-3 py-2 shadow-glass"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium uppercase text-gray-500">{t('filters.baths')}</span>
          <input
            type="number"
            min={0}
            value={filters.baths ?? ''}
            onChange={(event) => setFilters({ baths: event.target.value ? Number(event.target.value) : undefined })}
            className="rounded-2xl border border-white/30 bg-white/70 px-3 py-2 shadow-glass"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium uppercase text-gray-500">{t('filters.propertyType')}</span>
          <select
            value={filters.propertyType ?? ''}
            onChange={(event) => setFilters({ propertyType: event.target.value ? (event.target.value as typeof propertyTypes[number]) : undefined })}
            className="rounded-2xl border border-white/30 bg-white/70 px-3 py-2 shadow-glass"
          >
            <option value="">Any</option>
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium uppercase text-gray-500">{t('filters.tenure')}</span>
          <select
            value={filters.tenure ?? ''}
            onChange={(event) => setFilters({ tenure: event.target.value ? (event.target.value as typeof tenures[number]) : undefined })}
            className="rounded-2xl border border-white/30 bg-white/70 px-3 py-2 shadow-glass"
          >
            <option value="">Any</option>
            {tenures.map((tenure) => (
              <option key={tenure} value={tenure}>
                {tenure}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={() => setFilters({ priceMin: undefined, priceMax: undefined, beds: undefined, baths: undefined, propertyType: undefined, tenure: undefined })}>
          Clear filters
        </Button>
        <Button variant="ghost" onClick={() => resetPolygon()}>
          Clear drawn area
        </Button>
      </div>
    </Card>
  );
}
