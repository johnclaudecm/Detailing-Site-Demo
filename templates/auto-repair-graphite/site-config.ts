// Demo placeholder business for the auto-repair-graphite template.
// P6 (populate) swaps these values per lead — every page reads from here.
// SHAPE must match every other template's site-config (build type-checks
// all templates against the active one).
export const site = {
  name: 'Halden Auto Works',
  logo: 'HA',
  serviceLabel: 'Auto Repair',
  tagline:
    'Licensed auto repair in Etobicoke since 1998. Six bays, all makes, European and hybrid. Photos of the worn part before we replace it.',
  description:
    'Family-owned auto repair in Etobicoke, Toronto: diagnostics, brakes, suspension, maintenance, tires, A/C, engine and transmission, pre-purchase inspections and hybrid service for Etobicoke, Mississauga and the Kingsway. 24-month / 40,000 km warranty.',
  eyebrow: 'Etobicoke · since 1998',
  headline: 'Straight-talk auto repair in Etobicoke. We show you the worn part before we replace it.',
  phone: '(416) 555-0148',
  email: 'service@haldenautoworks.example',
  address: '62 Advance Rd, Etobicoke, ON M8Z 2T7',
  area: 'Etobicoke',
  city: 'Toronto',
  neighbourhoods: [
    'Etobicoke',
    'The Kingsway',
    'Islington Village',
    'Mimico',
    'New Toronto',
    'Long Branch',
    'Mississauga',
    'Port Credit',
  ],
  rating: 4.9,
  reviewCount: 386,
  licence: 'Licensed 310S technicians',
  established: 1998,
  hoursShort: 'Mon–Fri 7:30–6 · Sat 8–2',
  hours: [
    { days: 'Monday – Friday', time: '7:30 am – 6:00 pm' },
    { days: 'Saturday', time: '8:00 am – 2:00 pm' },
    { days: 'Sunday', time: 'Closed' },
  ],
  ctaOnline: 'Book a repair',
  headerCta: 'Book',
  stickyCta: 'Book a repair',
  social: {
    facebook: '#',
    instagram: '#',
  },
  // Owner — shown on the About page; blank name = hidden. Photo is a PLACEHOLDER.
  owner: {
    name: 'Dan Halden',
    role: 'Owner · 310S technician',
    photo: '/media/auto-repair-graphite/gallery-handover.jpg',
    quote: 'If a part can wait, I’ll tell you it can wait. You’ll be back anyway — I’d rather you came back because you trust us.',
  },
  // Proof — DEMO ONLY. `populate` overwrites these from business.yaml
  // (blank there = section hidden), so a lead never ships fake reviews.
  reviews: [
    {
      name: 'Priya S.',
      car: 'Honda CR-V',
      service: 'Brakes',
      date: 'Nov 2026',
      text: 'They texted me photos of my rear pads down to the metal, with a price, before touching anything. Done the same afternoon and the price was exactly the quote.',
    },
    {
      name: 'Mark D.',
      car: 'VW Golf GTI',
      service: 'Diagnostics',
      date: 'Oct 2026',
      text: 'Dealer wanted to replace the whole turbo. Halden found a split boost hose. Forty minutes and a fraction of the cost. That’s my shop now.',
    },
    {
      name: 'Angela R.',
      car: 'Toyota Prius',
      service: 'Hybrid service',
      date: 'Sep 2026',
      text: 'Hard to find people who actually know hybrids. They explained the inverter coolant service in plain English and drove me home on the shuttle.',
    },
  ] as { name: string; car: string; text: string; service?: string; date?: string }[],
  awards: [] as string[],
  brands: [] as string[],
  // Media: Pexels stock (see public/media/auto-repair-graphite/CREDITS.md).
  // gallery[] slot order: brakes, bay, engine, parts, lift, handover,
  // then the three process chapters, the diagram car, marquee and fleet photos.
  media: {
    heroVideo: '/media/auto-repair-graphite/hero.mp4',
    heroPoster: '/media/auto-repair-graphite/hero-video-poster.jpg',
    compareBefore: '',
    compareAfter: '',
    gallery: [
      '/media/auto-repair-graphite/gallery-brakes.jpg',
      '/media/auto-repair-graphite/gallery-bay.jpg',
      '/media/auto-repair-graphite/gallery-engine.jpg',
      '/media/auto-repair-graphite/gallery-parts.jpg',
      '/media/auto-repair-graphite/gallery-lift.jpg',
      '/media/auto-repair-graphite/gallery-handover.jpg',
      '/media/auto-repair-graphite/chapter-inspect.jpg',
      '/media/auto-repair-graphite/chapter-quote.jpg',
      '/media/auto-repair-graphite/chapter-fix.jpg',
      '/media/auto-repair-graphite/diagram-car.jpg',
      '/media/auto-repair-graphite/marquee.jpg',
      '/media/auto-repair-graphite/fleet.jpg',
    ],
  },
};

export type SiteConfig = typeof site;
