// One source of truth for sizes, packages and add-ons, shared by PackageCards,
// AddOns and DetailBookingFlow so the page and the booking can never disagree.

export const SIZES = [
  { id: 'coupe', label: 'Coupe' },
  { id: 'suv', label: 'Sedan / 2-Row SUV' },
  { id: 'large', label: '3-Row / Truck / Minivan' },
];

export type Package = {
  id: string;
  name: string;
  blurb: string;
  prices: [number, number, number];
  deposit?: boolean;
};

export const PACKAGES: Package[] = [
  {
    id: 'express',
    name: 'Express Detail',
    blurb: 'Hand wash, clay bar and sealant shine outside; vacuum and wipe-down inside. In and out in one morning.',
    prices: [129, 159, 189],
  },
  {
    id: 'full',
    name: 'Full Detail',
    blurb: 'Deep interior shampoo and extraction, leather and trim conditioning, paint decontamination and a six-month sealant.',
    prices: [249, 299, 349],
  },
  {
    id: 'ceramic',
    name: 'Ceramic Coating',
    blurb: 'Paint correction plus a professional ceramic coating. Cured protection that shrugs off Toronto road salt and brine all winter.',
    prices: [899, 1099, 1299],
    deposit: true,
  },
  {
    id: 'ppf',
    name: 'Paint Protection Film',
    blurb: 'Self-healing PPF on the high-impact panels — bumper, hood, mirrors. Clear, glossy, invisible.',
    prices: [1199, 1399, 1599],
    deposit: true,
  },
];

export const ADDONS = [
  { id: 'pet', name: 'Pet hair removal', price: 39, blurb: 'Deep extraction for embedded dog and cat hair — seats, carpets and the cargo area.' },
  { id: 'engine', name: 'Engine bay detail', price: 49, blurb: 'Degrease and dress the engine bay. Safe for daily drivers and EV frunks.' },
  { id: 'lights', name: 'Headlight restoration', price: 59, blurb: 'Sanded, polished and UV-sealed so cloudy lenses see clearly again.' },
  { id: 'salt', name: 'Salt stain extraction', price: 49, blurb: 'November to April: shampoo and extract road-salt stains from carpet and floor mats.' },
];

export const money = (n: number) => '$' + n.toLocaleString('en-CA');

/** Price-table button → booking listens, preselects, jumps to add-ons. */
export const BOOK_EVENT = 'detail:book';
export type BookDetail = { packageId: string; sizeIdx: number };
export const bookPackage = (detail: BookDetail) => {
  window.dispatchEvent(new CustomEvent<BookDetail>(BOOK_EVENT, { detail }));
  document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
