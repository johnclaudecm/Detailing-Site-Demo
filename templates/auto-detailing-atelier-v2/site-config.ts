// Demo placeholder business for the auto-detailing-atelier-v2 template.
// P6 (populate) swaps these values per lead — every page reads from here.
// SHAPE must match every other template's site-config (build type-checks
// all templates against the active one).
export const site = {
  name: 'Lumen Auto Atelier',
  logo: 'LA',
  serviceLabel: 'Auto Detailing',
  tagline:
    'Paint correction, ceramic coating and protection film in Oakville. Fixed prices, by appointment.',
  description:
    'Auto detailing atelier in Oakville, ON: paint correction, ceramic coating, paint protection film and interior restoration for Oakville, Burlington and Mississauga. Fixed prices in CAD + HST.',
  eyebrow: 'Oakville’s detailing atelier',
  headline: 'Swirl-free paint, one car at a time',
  phone: '905-555-0142',
  email: 'studio@lumenatelier.example',
  address: 'Unit 7, 1240 Speers Road, Oakville, ON L6L 2X4',
  area: 'Oakville',
  city: 'Oakville',
  neighbourhoods: [
    'Oakville',
    'Bronte',
    'Glen Abbey',
    'Burlington',
    'Mississauga',
    'Port Credit',
    'Clarkson',
    'Lorne Park',
  ],
  rating: 5.0,
  reviewCount: 214,
  licence: 'Certified coating & film installers',
  established: 2017,
  hoursShort: 'Tue–Fri 8–6 · Sat 9–4',
  hours: [
    { days: 'Tuesday – Friday', time: '8:00 am – 6:00 pm' },
    { days: 'Saturday', time: '9:00 am – 4:00 pm' },
    { days: 'Sunday – Monday', time: 'By appointment' },
  ],
  ctaOnline: 'Book a visit',
  headerCta: 'Book',
  stickyCta: 'Book a visit',
  social: {
    facebook: '#',
    instagram: '#',
  },
  // Owner — shown on the About page; blank name = hidden. Photo is a PLACEHOLDER.
  owner: {
    name: 'Elena V.',
    role: 'Founder & lead detailer',
    photo: '/media/auto-detailing-atelier-v2/gallery-paint.jpg',
    quote: 'We take one car at a time. No queue in the bay, no rushing a cure — just the hours the paint actually needs.',
  },
  // Proof — DEMO ONLY. `populate` overwrites these from business.yaml
  // (blank there = section hidden), so a lead never ships fake reviews.
  reviews: [
    {
      name: 'James W.',
      car: 'Porsche Macan',
      service: 'Ceramic Coating',
      date: 'Oct 2026',
      text: 'They walked me through the paint under the inspection lights before quoting a thing. The coating is flawless and the price matched to the dollar.',
    },
    {
      name: 'Nadia K.',
      car: 'BMW X5',
      service: 'Paint Correction',
      date: 'Sep 2026',
      text: 'Ten years of swirl marks gone in two days. It looks deeper than the day I bought it. Calm, careful people — you can tell they love the work.',
    },
    {
      name: 'Robert M.',
      car: 'Audi RS5',
      service: 'PPF front clip',
      date: 'Nov 2026',
      text: 'Film on the whole front end before winter. I honestly cannot find an edge. Booked online, confirmed by text within the hour.',
    },
  ] as { name: string; car: string; text: string; service?: string; date?: string }[],
  awards: [] as string[],
  brands: [] as string[],
  // Media: copies of the auto-detailing stock library (see CREDITS.md beside them).
  media: {
    heroVideo: '/media/auto-detailing-atelier-v2/hero.mp4',
    heroPoster: '/media/auto-detailing-atelier-v2/hero-video-poster.jpg',
    compareBefore: '/media/auto-detailing-atelier-v2/compare-before.jpg',
    compareAfter: '/media/auto-detailing-atelier-v2/compare-after.jpg',
    gallery: [
      '/media/auto-detailing-atelier-v2/gallery-ceramic.jpg',
      '/media/auto-detailing-atelier-v2/gallery-interior.jpg',
      '/media/auto-detailing-atelier-v2/gallery-headlight.jpg',
      '/media/auto-detailing-atelier-v2/gallery-pet.jpg',
      '/media/auto-detailing-atelier-v2/gallery-winter.jpg',
      '/media/auto-detailing-atelier-v2/gallery-paint.jpg',
    ],
  },
};

export type SiteConfig = typeof site;
