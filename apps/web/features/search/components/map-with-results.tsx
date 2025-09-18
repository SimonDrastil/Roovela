'use client';

import { useState } from 'react';
import { MapView } from './map-view';
import { ResultsPanel } from './results-panel';
import { FilterPanel } from './filter-panel';
import { SearchBar } from './search-bar';
import { useSearchResults } from '../use-search-results';

export function MapWithResults() {
  const { data, isLoading } = useSearchResults();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="flex h-[calc(100vh-120px)] flex-col gap-4 lg:h-[calc(100vh-160px)]">
      <div className="rounded-3xl border border-white/30 bg-white/60 p-4 shadow-glass">
        <SearchBar />
      </div>
        <div className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-[minmax(320px,420px)_1fr]">
          <div className="flex flex-1 flex-col gap-4 overflow-hidden">
            <FilterPanel />
            <ResultsPanel
              onHover={(id) => setHoveredId(id)}
              listings={data?.results ?? []}
              isLoading={Boolean(isLoading && !data)}
            />
            <div className="rounded-3xl border border-white/30 bg-white/50 shadow-glass lg:hidden">
              <MapView listings={data?.results ?? []} onHover={(id) => setHoveredId(id)} />
            </div>
          </div>
          <div className="hidden rounded-3xl border border-white/30 bg-white/50 shadow-glass lg:block">
            <MapView listings={data?.results ?? []} onHover={(id) => setHoveredId(id)} />
          </div>
        </div>
    </div>
  );
}
