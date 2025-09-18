import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { listings } from '@/data/listings';
import { ListingDetail } from '@/components/listing-detail';

export const dynamicParams = false;

export function generateStaticParams() {
  return listings.map((listing) => ({ slug: listing.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const listing = listings.find((item) => item.slug === params.slug);
  if (!listing) {
    return { title: 'Listing not found | Roovela' };
  }
  return {
    title: `${listing.title} | Roovela`,
    description: listing.description,
    openGraph: {
      title: `${listing.title} | Roovela`,
      description: listing.description,
      type: 'article'
    }
  };
}

export default function ListingPage({ params }: { params: { slug: string } }) {
  const listing = listings.find((item) => item.slug === params.slug);
  if (!listing) {
    notFound();
  }

  return <ListingDetail listing={listing} />;
}
