export type Listing = {
  id: string;
  slug: string;
  title: string;
  description: string;
  priceEur: number;
  currency: 'EUR';
  tenure: 'sale' | 'rent';
  beds: number;
  baths: number;
  sizeSqm: number;
  propertyType: 'house' | 'apartment' | 'condo' | 'townhouse' | 'land' | 'multi-family';
  amenities: string[];
  yearBuilt: number;
  city: string;
  countryCode: string;
  lat: number;
  lon: number;
  images: string[];
  energyRating?: string;
};

export const listings: Listing[] = [
  {
    id: 'de-berlin-001',
    slug: 'berlin-minimalist-loft',
    title: 'Minimalist Loft in Kreuzberg',
    description:
      'Soaring ceilings and floor-to-ceiling glass wrap this renovated factory loft with curated design details and a private rooftop.',
    priceEur: 980000,
    currency: 'EUR',
    tenure: 'sale',
    beds: 2,
    baths: 2,
    sizeSqm: 125,
    propertyType: 'apartment',
    amenities: ['balcony', 'elevator', 'furnished'],
    yearBuilt: 1898,
    city: 'Berlin',
    countryCode: 'DE',
    lat: 52.4986,
    lon: 13.4033,
    images: [
      'https://images.roovela.local/berlin-loft-1.webp',
      'https://images.roovela.local/berlin-loft-2.webp',
      'https://images.roovela.local/berlin-loft-3.webp'
    ],
    energyRating: 'B'
  },
  {
    id: 'fr-paris-002',
    slug: 'paris-seine-residence',
    title: 'Left Bank Seine Residence',
    description:
      'Historic Haussmann apartment reimagined with contemporary craftsmanship overlooking the Seine and Notre-Dame.',
    priceEur: 1450000,
    currency: 'EUR',
    tenure: 'sale',
    beds: 3,
    baths: 2,
    sizeSqm: 160,
    propertyType: 'apartment',
    amenities: ['balcony', 'elevator'],
    yearBuilt: 1875,
    city: 'Paris',
    countryCode: 'FR',
    lat: 48.8527,
    lon: 2.347,
    images: [
      'https://images.roovela.local/paris-leftbank-1.webp',
      'https://images.roovela.local/paris-leftbank-2.webp',
      'https://images.roovela.local/paris-leftbank-3.webp'
    ],
    energyRating: 'C'
  },
  {
    id: 'es-barcelona-003',
    slug: 'barcelona-eixample-terrace',
    title: 'Eixample Penthouse with Terraza',
    description:
      'A luminous penthouse with 270° terrace views, custom oak joinery, and integrated smart home features moments from Passeig de Gràcia.',
    priceEur: 780000,
    currency: 'EUR',
    tenure: 'sale',
    beds: 2,
    baths: 2,
    sizeSqm: 110,
    propertyType: 'apartment',
    amenities: ['balcony', 'furnished', 'elevator'],
    yearBuilt: 1920,
    city: 'Barcelona',
    countryCode: 'ES',
    lat: 41.3949,
    lon: 2.1623,
    images: [
      'https://images.roovela.local/barcelona-1.webp',
      'https://images.roovela.local/barcelona-2.webp',
      'https://images.roovela.local/barcelona-3.webp'
    ],
    energyRating: 'A'
  },
  {
    id: 'it-milan-004',
    slug: 'milan-brera-townhouse',
    title: 'Brera Townhouse with Winter Garden',
    description:
      'Four-level townhouse with private winter garden, artisan terrazzo, and EV-ready garage nestled in Brera.',
    priceEur: 1250000,
    currency: 'EUR',
    tenure: 'sale',
    beds: 4,
    baths: 3,
    sizeSqm: 210,
    propertyType: 'townhouse',
    amenities: ['garden', 'parking', 'furnished'],
    yearBuilt: 1910,
    city: 'Milano',
    countryCode: 'IT',
    lat: 45.4723,
    lon: 9.186,
    images: [
      'https://images.roovela.local/milan-1.webp',
      'https://images.roovela.local/milan-2.webp',
      'https://images.roovela.local/milan-3.webp'
    ],
    energyRating: 'B'
  },
  {
    id: 'pt-lisbon-005',
    slug: 'lisbon-alfama-azulejo',
    title: 'Azulejo Residence in Alfama',
    description:
      'Restored azulejo facade reveals a serene duplex with river views, geothermal comfort, and shared rooftop pool.',
    priceEur: 640000,
    currency: 'EUR',
    tenure: 'sale',
    beds: 3,
    baths: 2,
    sizeSqm: 150,
    propertyType: 'apartment',
    amenities: ['pool', 'balcony'],
    yearBuilt: 1850,
    city: 'Lisboa',
    countryCode: 'PT',
    lat: 38.711,
    lon: -9.129,
    images: [
      'https://images.roovela.local/lisbon-1.webp',
      'https://images.roovela.local/lisbon-2.webp',
      'https://images.roovela.local/lisbon-3.webp'
    ],
    energyRating: 'A'
  },
  {
    id: 'cz-prague-006',
    slug: 'prague-vinohrady-villa',
    title: 'Vinohrady Villa with Orangery',
    description:
      'Grand Art Nouveau villa reimagined with geothermal heating, private orangery, and wellness pavilion.',
    priceEur: 2100000,
    currency: 'EUR',
    tenure: 'sale',
    beds: 6,
    baths: 5,
    sizeSqm: 420,
    propertyType: 'house',
    amenities: ['garden', 'parking', 'pool'],
    yearBuilt: 1902,
    city: 'Praha',
    countryCode: 'CZ',
    lat: 50.0755,
    lon: 14.4378,
    images: [
      'https://images.roovela.local/prague-1.webp',
      'https://images.roovela.local/prague-2.webp',
      'https://images.roovela.local/prague-3.webp'
    ],
    energyRating: 'B'
  },
  {
    id: 'se-stockholm-007',
    slug: 'stockholm-archipelago-retreat',
    title: 'Archipelago Retreat on Lidingö',
    description:
      'Waterfront retreat with cedar sauna, private dock, and panoramic glazing facing the Stockholm archipelago.',
    priceEur: 890000,
    currency: 'EUR',
    tenure: 'sale',
    beds: 4,
    baths: 3,
    sizeSqm: 195,
    propertyType: 'house',
    amenities: ['garden', 'parking', 'furnished'],
    yearBuilt: 1988,
    city: 'Stockholm',
    countryCode: 'SE',
    lat: 59.36,
    lon: 18.15,
    images: [
      'https://images.roovela.local/stockholm-1.webp',
      'https://images.roovela.local/stockholm-2.webp',
      'https://images.roovela.local/stockholm-3.webp'
    ],
    energyRating: 'A'
  },
  {
    id: 'no-oslo-008',
    slug: 'oslo-fjord-terrace',
    title: 'Fjord Terrace Residence',
    description:
      'Terraced residence carved into the hillside with passive-house insulation, fjord views, and smart geothermal.',
    priceEur: 720000,
    currency: 'EUR',
    tenure: 'sale',
    beds: 3,
    baths: 3,
    sizeSqm: 175,
    propertyType: 'house',
    amenities: ['parking', 'garden'],
    yearBuilt: 2016,
    city: 'Oslo',
    countryCode: 'NO',
    lat: 59.9139,
    lon: 10.7522,
    images: [
      'https://images.roovela.local/oslo-1.webp',
      'https://images.roovela.local/oslo-2.webp',
      'https://images.roovela.local/oslo-3.webp'
    ],
    energyRating: 'A'
  },
  {
    id: 'gb-london-009',
    slug: 'london-kensington-mews',
    title: 'Kensington Mews Residence',
    description:
      'Meticulously reimagined mews home with triple-height atrium, cinema lounge, and biophilic courtyard.',
    priceEur: 2350000,
    currency: 'EUR',
    tenure: 'sale',
    beds: 5,
    baths: 4,
    sizeSqm: 260,
    propertyType: 'house',
    amenities: ['parking', 'furnished'],
    yearBuilt: 1880,
    city: 'London',
    countryCode: 'GB',
    lat: 51.501,
    lon: -0.196,
    images: [
      'https://images.roovela.local/london-1.webp',
      'https://images.roovela.local/london-2.webp',
      'https://images.roovela.local/london-3.webp'
    ],
    energyRating: 'B'
  },
  {
    id: 'nl-amsterdam-010',
    slug: 'amsterdam-canal-penthouse',
    title: 'Canal Penthouse on Keizersgracht',
    description:
      'Top-floor penthouse with cantilevered glass gallery, canal panoramas, and private boat mooring.',
    priceEur: 990000,
    currency: 'EUR',
    tenure: 'sale',
    beds: 3,
    baths: 2,
    sizeSqm: 180,
    propertyType: 'apartment',
    amenities: ['balcony', 'furnished'],
    yearBuilt: 1730,
    city: 'Amsterdam',
    countryCode: 'NL',
    lat: 52.3738,
    lon: 4.891,
    images: [
      'https://images.roovela.local/amsterdam-1.webp',
      'https://images.roovela.local/amsterdam-2.webp',
      'https://images.roovela.local/amsterdam-3.webp'
    ],
    energyRating: 'C'
  }
];
