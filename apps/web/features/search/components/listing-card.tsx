'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Listing } from '@/data/listings';
import { Button, Card } from '@roovela/ui';
import { useFavorites } from '@/features/search/favorites';
import clsx from 'clsx';
import { useCurrency } from '@/features/currency/store';
import { formatCurrency } from '@/data/currencies';

export function ListingCard({ listing }: { listing: Listing }) {
  const { favorites, toggleFavorite } = useFavorites();
  const isFavorite = favorites.includes(listing.id);
  const { currency } = useCurrency();

  return (
    <Card frosted className="flex flex-col overflow-hidden">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={listing.images[0] ?? '/placeholder.webp'}
          alt={listing.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-black shadow-glass">
          {formatCurrency(listing.priceEur, currency)}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-black">{listing.title}</h3>
            <button
              type="button"
              onClick={() => toggleFavorite(listing.id)}
              className={clsx(
                'rounded-full border border-white/30 bg-white/70 px-3 py-1 text-xs font-medium shadow-glass transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
                isFavorite ? 'text-black' : 'text-gray-600'
              )}
            >
              {isFavorite ? '★ Saved' : '☆ Save'}
            </button>
          </div>
          <p className="text-sm text-gray-600">
            {listing.city}, {listing.countryCode}
          </p>
          <p className="text-sm text-gray-600">
            {listing.beds} bd · {listing.baths} ba · {listing.sizeSqm} m²
          </p>
        </div>
        <p className="line-clamp-3 text-sm text-gray-600">{listing.description}</p>
        <div className="mt-auto flex items-center justify-between gap-2">
          <Link
            href={`/listing/${listing.slug}`}
            className="rounded-2xl border border-white/30 bg-white/70 px-4 py-2 text-sm font-medium text-black shadow-glass transition hover:bg-white"
          >
            View details
          </Link>
          <Button
            type="button"
            variant={isFavorite ? 'ghost' : 'primary'}
            onClick={() => toggleFavorite(listing.id)}
          >
            {isFavorite ? 'Remove' : 'Save'}
          </Button>
        </div>
      </div>
    </Card>
  );
}
