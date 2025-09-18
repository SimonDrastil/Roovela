'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type PropertyType = 'house' | 'apartment' | 'condo' | 'townhouse' | 'land' | 'multi-family';
export type Tenure = 'sale' | 'rent';

export type SearchFilters = {
  priceMin?: number;
  priceMax?: number;
  beds?: number;
  baths?: number;
  propertyType?: PropertyType;
  tenure?: Tenure;
};

export type Viewport = {
  north: number;
  south: number;
  east: number;
  west: number;
};

type SearchState = {
  query: string;
  filters: SearchFilters;
  polygon?: GeoJSON.Polygon | GeoJSON.MultiPolygon;
  viewport?: Viewport;
  setQuery: (query: string) => void;
  setFilters: (filters: Partial<SearchFilters>) => void;
  setViewport: (viewport: Viewport) => void;
  setPolygon: (polygon?: GeoJSON.Polygon | GeoJSON.MultiPolygon) => void;
  resetPolygon: () => void;
};

export const useSearchState = create<SearchState>()(
  persist(
    (set) => ({
      query: '',
      filters: {},
      polygon: undefined,
      viewport: undefined,
      setQuery: (query) => set({ query }),
      setFilters: (filters) =>
        set((state) => {
          const merged = { ...state.filters, ...filters } as Record<string, unknown>;
          Object.entries(merged).forEach(([key, value]) => {
            if (value === undefined || value === null || value === '') {
              delete merged[key];
            }
          });
          return { filters: merged as SearchFilters };
        }),
      setViewport: (viewport) => set({ viewport }),
      setPolygon: (polygon) => set({ polygon }),
      resetPolygon: () => set({ polygon: undefined })
    }),
    {
      name: 'roovela-search'
    }
  )
);
