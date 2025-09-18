'use client';

import { useMemo, useState } from 'react';
import { ListingCard } from './listing-card';
import { Listing } from '@/data/listings';
import { useI18n } from '@/i18n';

export function ResultsPanel({
  onHover,
  listings,
  isLoading
}: {
  onHover: (id: string | null) => void;
  listings: Listing[];
  isLoading: boolean;
}) {
  const { t } = useI18n();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const resolved = useMemo(() => listings ?? [], [listings]);

  return (
    <div className="flex h-full flex-col gap-4 overflow-y-auto pr-2">
      {isLoading && (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="h-48 animate-pulse rounded-3xl bg-white/50" />
          ))}
        </div>
      )}
      {!isLoading && resolved.length === 0 && (
        <div className="rounded-3xl border border-dashed border-gray-300 bg-white/60 p-6 text-center text-sm text-gray-600">
          {t('search.empty')}
        </div>
      )}
      {resolved.map((listing: Listing) => (
        <div
          key={listing.id}
          onMouseEnter={() => {
            setHoveredId(listing.id);
            onHover(listing.id);
          }}
          onMouseLeave={() => {
            setHoveredId(null);
            onHover(null);
          }}
          className={hoveredId === listing.id ? 'scale-[1.01] transition-transform' : 'transition-transform'}
        >
          <ListingCard listing={listing} />
        </div>
      ))}
    </div>
  );
}
