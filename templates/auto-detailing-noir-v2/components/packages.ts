// One source of truth for sizes + packages, shared by Pricing and BookingFlow
// so the cards and the booking steps can never quote different prices.

export const SIZES = [
  { id: 'coupe', label: 'Coupe', hint: '2-door cars' },
  { id: 'suv', label: 'Sedan / SUV', hint: 'Sedans, hatchbacks, 2-row SUVs' },
  { id: 'large', label: 'Truck / Van', hint: '3-row SUVs, trucks, minivans' },
];

export type Package = {
  id: string;
  name: string;
  blurb: string;
  time: string;
  prices: [number, number, number];
  deposit?: boolean;
  popular?: boolean;
};

export const PACKAGES: Package[] = [
  {
    id: 'express',
    name: 'Express Detail',
    blurb: 'Hand wash, clay bar and sealant outside; vacuum and wipe-down inside.',
    time: 'About 2 hours',
    prices: [129, 159, 189],
  },
  {
    id: 'full',
    name: 'Full Detail',
    blurb: 'Deep interior shampoo and extraction, leather and trim conditioning, paint decontamination and a six-month sealant.',
    time: '3–5 hours',
    prices: [249, 299, 349],
    popular: true,
  },
  {
    id: 'ceramic',
    name: 'Ceramic Coating',
    blurb: 'Single-stage correction plus a professional ceramic coating — gloss and protection that shrugs off road salt.',
    time: 'Drop-off, next day',
    prices: [899, 1099, 1299],
    deposit: true,
  },
  {
    id: 'ppf',
    name: 'Paint Protection Film',
    blurb: 'Self-healing film on the high-impact panels — bumper, hood, mirrors. Clear, glossy, invisible.',
    time: 'Drop-off, next day',
    prices: [1199, 1399, 1599],
    deposit: true,
  },
];

export const ADDONS = [
  { id: 'pet', label: 'Pet hair removal', price: 39 },
  { id: 'engine', label: 'Engine bay detail', price: 49 },
  { id: 'lights', label: 'Headlight restoration', price: 59 },
  { id: 'salt', label: 'Salt stain extraction', price: 49 },
];

export const money = (n: number) => '$' + n.toLocaleString('en-CA');

/** Pricing "Book" button → BookingFlow listens and jumps to add-ons. */
export const BOOK_EVENT = 'noir:book';
export type BookDetail = { packageId: string; sizeIdx: number };
