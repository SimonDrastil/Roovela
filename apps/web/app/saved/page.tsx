'use client';

import { Shell } from '@/components/shell';
import { useFavorites } from '@/features/search/favorites';
import { listings } from '@/data/listings';
import { ListingCard } from '@/features/search/components/listing-card';

export default function SavedPage() {
  const { favorites } = useFavorites();
  const savedListings = listings.filter((listing) => favorites.includes(listing.id));

  return (
    <Shell>
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold text-black">Saved homes</h1>
        {savedListings.length === 0 ? (
          <p className="text-sm text-gray-600">You have not saved any homes yet. Discover properties on the map to start.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {savedListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </Shell>
  );
}
