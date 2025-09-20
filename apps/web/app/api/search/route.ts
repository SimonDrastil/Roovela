import { NextResponse } from 'next/server';
import { listings } from '@/data/listings';
import booleanPointInPolygon from '@turf/boolean-point-in-polygon';
import { point, polygon, multiPolygon, bboxPolygon } from '@turf/helpers';

export type SearchRequest = {
  text?: string;
  bbox?: { north: number; south: number; east: number; west: number };
  polygon?: GeoJSON.Polygon | GeoJSON.MultiPolygon;
  filters?: {
    priceMin?: number;
    priceMax?: number;
    beds?: number;
    baths?: number;
    propertyType?: string;
    tenure?: string;
  };
};

export async function POST(request: Request) {
  const body = (await request.json()) as SearchRequest;
  const { text, bbox, polygon: polygonShape, filters } = body;

  const filtered = listings.filter((listing) => {
    if (text) {
      const lc = text.toLowerCase();
      if (!`${listing.title} ${listing.description} ${listing.city}`.toLowerCase().includes(lc)) {
        return false;
      }
    }

    if (filters?.priceMin && listing.priceEur < filters.priceMin) return false;
    if (filters?.priceMax && listing.priceEur > filters.priceMax) return false;
    if (filters?.beds && listing.beds < filters.beds) return false;
    if (filters?.baths && listing.baths < filters.baths) return false;
    if (filters?.propertyType && listing.propertyType !== filters.propertyType) return false;
    if (filters?.tenure && listing.tenure !== filters.tenure) return false;

    if (polygonShape) {
      const turfPoint = point([listing.lon, listing.lat]);
      const intersects =
        polygonShape.type === 'Polygon'
          ? booleanPointInPolygon(turfPoint, polygon(polygonShape.coordinates))
          : booleanPointInPolygon(turfPoint, multiPolygon(polygonShape.coordinates));
      if (!intersects) return false;
    } else if (bbox) {
      const shape = bboxPolygon([bbox.west, bbox.south, bbox.east, bbox.north]);
      if (!booleanPointInPolygon(point([listing.lon, listing.lat]), shape)) {
        return false;
      }
    }

    return true;
  });

  const clusters = filtered.reduce<Record<string, { lat: number; lon: number; count: number }>>((acc, listing) => {
    const keyLat = Math.round(listing.lat * 10) / 10;
    const keyLon = Math.round(listing.lon * 10) / 10;
    const key = `${keyLat}:${keyLon}`;
    if (!acc[key]) {
      acc[key] = { lat: keyLat, lon: keyLon, count: 0 };
    }
    acc[key].count += 1;
    return acc;
  }, {});

  return NextResponse.json({
    results: filtered,
    total: filtered.length,
    clusters: Object.values(clusters)
  });
}
