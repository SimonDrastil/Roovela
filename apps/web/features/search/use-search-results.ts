'use client';

import { useQuery } from '@tanstack/react-query';
import { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useSearchState } from './state';
import { Listing } from '@/data/listings';

type SearchResponse = {
  results: Listing[];
  total: number;
};

export function useSearchResults() {
  const { query, filters, viewport, polygon } = useSearchState();
  const router = useRouter();

  const serializedFilters = useMemo(() => ({
    ...filters,
    query,
    bbox: viewport ? `${viewport.west},${viewport.south},${viewport.east},${viewport.north}` : undefined,
    polygon: polygon ? JSON.stringify(polygon) : undefined
  }), [filters, polygon, query, viewport]);

  useEffect(() => {
    const next = Object.fromEntries(Object.entries(serializedFilters).filter(([, value]) => Boolean(value)));
    const stringified = Object.entries(next)
      .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
      .join('&');
    router.replace(stringified ? `?${stringified}` : '?');
  }, [serializedFilters, router]);

  const queryResult = useQuery({
    queryKey: ['search', serializedFilters],
    queryFn: async () => {
      const response = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: query,
          bbox: viewport,
          polygon,
          filters
        })
      });
      if (!response.ok) {
        throw new Error('Failed to search listings');
      }
      return (await response.json()) as SearchResponse;
    },
    keepPreviousData: true
  });

  return queryResult;
}
