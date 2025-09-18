'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Listing } from '@/data/listings';
import { Shell } from './shell';
import { Button, Card } from '@roovela/ui';
import { useCurrency } from '@/features/currency/store';
import { formatCurrency } from '@/data/currencies';

export function ListingDetail({ listing }: { listing: Listing }) {
  const { currency } = useCurrency();

  return (
    <Shell>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
        <div className="space-y-6">
          <section className="rounded-3xl border border-white/30 bg-white/70 p-4 shadow-glass">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {listing.images.map((image, index) => (
                <div key={image} className={`relative h-64 w-full overflow-hidden rounded-2xl ${index === 0 ? 'md:col-span-2' : ''}`}>
                  <Image src={image} alt={listing.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-white/30 bg-white/70 p-6 shadow-glass">
            <h1 className="text-3xl font-semibold text-black">{listing.title}</h1>
            <p className="mt-2 text-gray-600">
              {listing.city}, {listing.countryCode}
            </p>
            <p className="mt-4 text-lg font-semibold text-black">{formatCurrency(listing.priceEur, currency)}</p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm text-gray-600">
              <span>{listing.beds} beds</span>
              <span>{listing.baths} baths</span>
              <span>{listing.sizeSqm} m²</span>
              <span>Built {listing.yearBuilt}</span>
              {listing.energyRating && <span>EPC {listing.energyRating}</span>}
            </div>
            <p className="mt-6 whitespace-pre-line text-gray-700">{listing.description}</p>
          </section>

          <section className="grid gap-4 md:grid-cols-2">
            <Card frosted className="p-4">
              <h2 className="text-lg font-semibold text-black">Neighborhood</h2>
              <p className="mt-2 text-sm text-gray-600">
                Explore cultural hotspots, parks, cafés, and transit all within a 15-minute radius. Roovela curates amenities to
                match your lifestyle preferences.
              </p>
            </Card>
            <Card frosted className="p-4">
              <h2 className="text-lg font-semibold text-black">Valuation insights</h2>
              <p className="mt-2 text-sm text-gray-600">
                Our AVM-lite blends comparable listings, amenities, and sustainability indicators to surface a fair value range.
                Request a personalized valuation session with a Roovela analyst.
              </p>
              <Link href="/api/estimate" className="mt-3 inline-block text-sm text-black underline">
                Request valuation
              </Link>
            </Card>
          </section>
        </div>

        <div className="space-y-4">
          <Card frosted className="sticky top-24 space-y-4 p-6">
            <h2 className="text-xl font-semibold text-black">Connect</h2>
            <p className="text-sm text-gray-600">Share your availability and requirements to arrange a private viewing.</p>
            <form className="space-y-3">
              <input
                type="text"
                required
                placeholder="Your name"
                className="w-full rounded-2xl border border-white/30 bg-white/80 px-3 py-2 text-sm shadow-glass"
              />
              <input
                type="email"
                required
                placeholder="Email"
                className="w-full rounded-2xl border border-white/30 bg-white/80 px-3 py-2 text-sm shadow-glass"
              />
              <textarea
                placeholder="Tell us about your timeline"
                className="h-24 w-full rounded-2xl border border-white/30 bg-white/80 px-3 py-2 text-sm shadow-glass"
              />
              <Button type="submit" className="w-full">
                Contact agent
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </Shell>
  );
}
