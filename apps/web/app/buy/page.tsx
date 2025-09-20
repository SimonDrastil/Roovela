'use client';

import { useEffect } from 'react';
import { Shell } from '@/components/shell';
import { MapWithResults } from '@/features/search/components/map-with-results';
import { useSearchState } from '@/features/search/state';

export default function BuyPage() {
  const { setFilters } = useSearchState();

  useEffect(() => {
    setFilters({ tenure: 'sale' });
  }, [setFilters]);

  return (
    <Shell>
      <MapWithResults />
    </Shell>
  );
}
