'use client';

import { useEffect, useRef } from 'react';
import maplibregl, { Map } from 'maplibre-gl';
import MapboxDraw from '@maplibre/maplibre-gl-draw';
import 'maplibre-gl/dist/maplibre-gl.css';
import '@maplibre/maplibre-gl-draw/dist/maplibre-gl-draw.css';
import { Listing } from '@/data/listings';
import { useSearchState } from '../state';

const API_KEY = process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY ?? 'd2f92aeb8b774dbcbd4aacbb3158f1a0';

export function MapView({ listings, onHover }: { listings: Listing[]; onHover?: (id: string | null) => void }) {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<Map | null>(null);
  const { setViewport, polygon, setPolygon } = useSearchState();

  useEffect(() => {
    if (!mapContainer.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: mapContainer.current,
      style: `https://maps.geoapify.com/v1/styles/osm-bright/style.json?apiKey=${API_KEY}`,
      center: [10, 50],
      zoom: 4
    });

    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-right');
    map.addControl(new maplibregl.FullscreenControl());
    map.addControl(new maplibregl.ScaleControl({ unit: 'metric' }));

    const draw = new MapboxDraw({
      displayControlsDefault: false,
      controls: {
        polygon: true,
        trash: true
      }
    });

    map.addControl(draw, 'top-left');

    map.on('moveend', () => {
      const bounds = map.getBounds();
      setViewport({
        north: bounds.getNorth(),
        south: bounds.getSouth(),
        east: bounds.getEast(),
        west: bounds.getWest()
      });
    });

    map.on('load', () => {
      if (polygon) {
        draw.set({
          type: 'FeatureCollection',
          features: [
            {
              type: 'Feature',
              properties: {},
              geometry: polygon
            }
          ]
        });
      }
    });

    map.on('draw.create', (event) => {
      const feature = event.features[0];
      if (feature?.geometry?.type === 'Polygon' || feature?.geometry?.type === 'MultiPolygon') {
        setPolygon(feature.geometry as GeoJSON.Polygon | GeoJSON.MultiPolygon);
      }
    });

    map.on('draw.update', (event) => {
      const feature = event.features[0];
      if (feature?.geometry?.type === 'Polygon' || feature?.geometry?.type === 'MultiPolygon') {
        setPolygon(feature.geometry as GeoJSON.Polygon | GeoJSON.MultiPolygon);
      }
    });

    map.on('draw.delete', () => {
      setPolygon(undefined);
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [polygon, setPolygon, setViewport]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const markerElements: maplibregl.Marker[] = [];

    listings.forEach((listing) => {
      const el = document.createElement('div');
      el.className = 'flex items-center justify-center rounded-full bg-black text-white shadow-glass';
      el.style.width = '32px';
      el.style.height = '32px';
      el.style.fontSize = '12px';
      el.style.fontWeight = '600';
      el.style.transition = 'transform 160ms cubic-bezier(0.22,1,0.36,1)';
      el.textContent = '€';

      el.addEventListener('mouseenter', () => {
        el.style.transform = 'scale(1.1)';
        onHover?.(listing.id);
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'scale(1)';
        onHover?.(null);
      });

      const marker = new maplibregl.Marker({ element: el }).setLngLat([listing.lon, listing.lat]).addTo(map);
      markerElements.push(marker);
    });

    return () => {
      markerElements.forEach((marker) => marker.remove());
    };
  }, [listings, onHover]);

  return <div ref={mapContainer} className="h-full w-full rounded-3xl border border-white/30 shadow-glass" />;
}
