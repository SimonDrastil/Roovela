'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type FavoritesState = {
  favorites: string[];
  toggleFavorite: (id: string) => void;
};

export const useFavorites = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],
      toggleFavorite: (id) => {
        const { favorites } = get();
        const exists = favorites.includes(id);
        set({
          favorites: exists ? favorites.filter((fav) => fav !== id) : [...favorites, id]
        });
      }
    }),
    { name: 'roovela-favorites' }
  )
);
