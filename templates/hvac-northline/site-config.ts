// Demo placeholder business for the hvac-northline template.
// P6 (populate) swaps these values per lead — every page reads from here.
// SHAPE must match every other template's site-config (build type-checks
// all templates against the active one). Keys keep the repo's en-CA names
// (`licence`, `neighbourhoods`); the VALUES are en-US for this Ohio demo.
export const site = {
  name: 'Northline Heating & Air',
  logo: 'NL',
  serviceLabel: 'Heating & Cooling',
  tagline:
    'Furnace, AC and heat pump service for Columbus homes. A fixed price before we start, same-day visits, and a real person on the phone at 3 a.m.',
  description:
    'Heating and cooling repair, replacement and maintenance in Columbus, Ohio: furnaces, central AC, heat pumps, boilers, ductwork, indoor air quality and thermostats for Grandview, Upper Arlington, Clintonville and nearby. 24/7 emergency line.',
  eyebrow: 'Heating · Cooling · Air quality',
  headline: 'Warm by tonight. Fixed price before we start.',
  phone: '(614) 555-0142',
  email: 'hello@northlineheating.example',
  address: '1480 W 5th Ave, Columbus, OH 43212',
  area: 'Columbus',
  city: 'Columbus',
  neighbourhoods: [
    'Grandview Heights',
    'Upper Arlington',
    'Victorian Village',
    'Short North',
    'Clintonville',
    'German Village',
    'Hilliard',
    'Dublin',
    'Worthington',
    'Bexley',
  ],
  rating: 4.9,
  reviewCount: 1240,
  licence: 'Ohio licensed HVAC contractor',
  established: 2004,
  hoursShort: 'Mon–Fri 7–7 · Sat 8–4 · 24/7 emergency',
  hours: [
    { days: 'Monday – Friday', time: '7:00 am – 7:00 pm' },
    { days: 'Saturday', time: '8:00 am – 4:00 pm' },
    { days: 'Sunday', time: 'Emergency calls only' },
    { days: 'Emergency line', time: '24 / 7' },
  ],
  ctaOnline: 'Book a visit',
  headerCta: 'Book a visit',
  stickyCta: 'Book a visit',
  social: {
    facebook: '#',
    instagram: '#',
  },
  // Owner — shown on the About page; blank name = hidden. Photo is a PLACEHOLDER.
  owner: {
    name: 'Dana Kowalski',
    role: 'Owner · Master HVAC technician',
    photo: '/media/hvac-northline/tech-gauge.jpg',
    quote: 'Nobody calls us on a good day. So we pick up, we show up when we said, and we tell you the price before the toolbox opens.',
  },
  // Proof — DEMO ONLY. `populate` overwrites these from business.yaml
  // (blank there = section hidden), so a lead never ships fake reviews.
  reviews: [
    {
      name: 'Megan T.',
      car: 'Grandview Heights',
      service: 'Furnace repair',
      date: 'Nov 2026',
      text: 'Furnace quit at 10 p.m. with a newborn in the house. Someone answered on the second ring, the tech was here before midnight, and the price was exactly what they said on the phone.',
    },
    {
      name: 'Luis R.',
      car: 'Clintonville',
      service: 'Heat pump install',
      date: 'Oct 2026',
      text: 'Three companies quoted us. Northline was the only one who measured every room before pricing it. Our upstairs is finally the same temperature as the downstairs.',
    },
    {
      name: 'Priya N.',
      car: 'Upper Arlington',
      service: 'AC repair',
      date: 'Aug 2026',
      text: 'Another company said we needed a new condenser. Northline found a failed capacitor and fixed it in forty minutes. Honest people.',
    },
    {
      name: 'Tom & Ellen B.',
      car: 'German Village',
      service: 'Boiler service',
      date: 'Jan 2026',
      text: 'Our 1920s house has an old boiler most companies won’t touch. They knew it, serviced it, and walked us through every radiator valve.',
    },
    {
      name: 'Andre W.',
      car: 'Hilliard',
      service: 'Maintenance plan',
      date: 'Sep 2026',
      text: 'The tune-up reminders just show up, they come when they say, and the techs put shoe covers on without being asked. Easy.',
    },
  ] as { name: string; car: string; text: string; service?: string; date?: string }[],
  awards: [] as string[],
  brands: [] as string[],
  // Media: Pexels stock (see public/media/hvac-northline/CREDITS.md).
  // gallery[] slot order: outdoor unit inspection, gauge check, radiator, living room.
  media: {
    heroVideo: '',
    heroPoster: '/media/hvac-northline/tech-inspect.jpg',
    compareBefore: '',
    compareAfter: '',
    gallery: [
      '/media/hvac-northline/tech-inspect.jpg',
      '/media/hvac-northline/tech-gauge.jpg',
      '/media/hvac-northline/radiator.jpg',
      '/media/hvac-northline/living-room.jpg',
    ],
  },
};

export type SiteConfig = typeof site;
