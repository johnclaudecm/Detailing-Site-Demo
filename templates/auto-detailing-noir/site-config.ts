// Demo placeholder business for the auto-detailing-noir template.
// P6 (populate) swaps these values per lead — every page reads from here.
// SHAPE must match every other template's site-config (build type-checks
// all templates against the active one).
export const site = {
  name: 'Apex Detail Studio',
  logo: 'AD',
  serviceLabel: 'Auto Detailing',
  tagline:
    'Ceramic coating, paint protection film and studio-grade detailing in Etobicoke since 2015.',
  description:
    'Auto detailing studio in Etobicoke, Toronto: ceramic coating, paint protection film, paint correction and full interior detailing. Fixed prices in CAD + HST — book online.',
  eyebrow: 'Etobicoke’s protection & detailing studio',
  headline: 'Premium paint protection and detailing in Etobicoke',
  phone: '416-555-0177',
  email: 'studio@apexdetail.example',
  address: '1820 The Queensway, Etobicoke, ON M8Z 1V8',
  area: 'Etobicoke',
  city: 'Toronto',
  neighbourhoods: [
    'Etobicoke',
    'Mimico',
    'The Kingsway',
    'Islington',
    'Long Branch',
    'Mississauga',
    'High Park',
    'Swansea',
  ],
  rating: 4.9,
  reviewCount: 618,
  licence: 'Certified coating installers',
  established: 2015,
  hoursShort: 'Mon–Fri 8–6 · Sat 9–5',
  hours: [
    { days: 'Monday – Friday', time: '8:00 am – 6:00 pm' },
    { days: 'Saturday', time: '9:00 am – 5:00 pm' },
    { days: 'Sunday', time: 'Closed' },
  ],
  ctaOnline: 'See prices & book',
  headerCta: 'Get a quote',
  stickyCta: 'See your price & book',
  social: {
    facebook: '#',
    instagram: '#',
  },
  // Owner strip ("Meet the owner") — populate fills it per lead; blank
  // name = section hidden. photo is a PLACEHOLDER until the lead's own.
  owner: {
    name: 'Daniel R.',
    role: 'Founder & lead detailer',
    photo: '/media/auto-detailing-noir/owner.jpg',
    quote: 'I started this studio because I was tired of shops that quote one price and charge another. Every car gets the same care I give my own — and you know the price before I pick up a polisher.',
  },
  // Proof — DEMO ONLY. `populate` overwrites these from business.yaml
  // (blank there = section hidden), so a lead never ships fake reviews.
  reviews: [
    {
      name: 'Priya S.',
      car: 'Tesla Model Y',
      text: 'Booked online at 10pm, price was exactly what the site said. Ceramic coating looks like glass and salt just rinses off now.',
    },
    {
      name: 'Marco D.',
      car: 'BMW M340i',
      text: 'They walked me through every step of the correction before touching the paint. Swirls are gone. Worth every dollar.',
    },
    {
      name: 'Hannah L.',
      car: 'Honda CR-V',
      text: 'Two kids and a dog — the interior was a disaster. Came back looking brand new, and they had it done same day.',
    },
  ] as { name: string; car: string; text: string }[],
  awards: [
    'Top-rated detailer in Etobicoke — Google reviews 2025',
    'Certified ceramic coating installer — Gtechniq 2024',
    '600+ reviews, 4.9 average — Google 2025',
    'Fully insured indoor studio — since 2015',
  ] as string[],
  brands: [
    'Gtechniq',
    'XPEL',
    'Koch-Chemie',
    'Rupes',
    'Gyeon',
    'Meguiar’s',
  ] as string[],
  // Media: placeholders in public/media/auto-detailing-noir/ (copies of the
  // light template's library) — swap for dark stock later, same filenames.
  media: {
    heroVideo: '/media/auto-detailing-noir/hero.mp4',
    heroPoster: '/media/auto-detailing-noir/hero-video-poster.jpg',
    compareBefore: '/media/auto-detailing-noir/compare-before.jpg',
    compareAfter: '/media/auto-detailing-noir/compare-after.jpg',
    gallery: [
      '/media/auto-detailing-noir/gallery-ceramic.jpg',
      '/media/auto-detailing-noir/gallery-interior.jpg',
      '/media/auto-detailing-noir/gallery-headlight.jpg',
      '/media/auto-detailing-noir/gallery-pet.jpg',
      '/media/auto-detailing-noir/gallery-winter.jpg',
      '/media/auto-detailing-noir/gallery-paint.jpg',
    ],
  },
};

export type SiteConfig = typeof site;
