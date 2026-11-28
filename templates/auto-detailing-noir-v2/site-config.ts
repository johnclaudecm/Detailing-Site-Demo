// Demo placeholder business for the auto-detailing-noir-v2 template.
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
  ctaOnline: 'Book your price',
  headerCta: 'Book your price',
  stickyCta: 'Book your fixed price',
  social: {
    facebook: '#',
    instagram: '#',
  },
  // Owner strip ("Meet the owner") — populate fills it per lead; blank
  // name = section hidden. photo is a PLACEHOLDER until the lead's own.
  owner: {
    name: 'Daniel R.',
    role: 'Founder & lead detailer',
    photo: '/media/auto-detailing-noir-v2/owner.jpg',
    quote: 'I started this studio because I was tired of shops that quote one price and charge another. Every car gets the same care I give my own — and you know the price before I pick up a polisher.',
  },
  // Proof — DEMO ONLY. `populate` overwrites these from business.yaml
  // (blank there = section hidden), so a lead never ships fake reviews.
  reviews: [
    {
      name: 'Priya S.',
      car: 'Tesla Model Y',
      service: 'Ceramic Coating',
      date: 'Oct 2026',
      text: 'Booked online at 10pm, price was exactly what the site said. Ceramic coating looks like glass and salt just rinses off now.',
    },
    {
      name: 'Marco D.',
      car: 'BMW M340i',
      service: 'Paint correction',
      date: 'Sep 2026',
      text: 'They walked me through every step of the correction before touching the paint. Swirls are gone. Worth every dollar.',
    },
    {
      name: 'Hannah L.',
      car: 'Honda CR-V',
      service: 'Full Detail',
      date: 'Nov 2026',
      text: 'Two kids and a dog — the interior was a disaster. Came back looking brand new, and they had it done same day.',
    },
    {
      name: 'Kevin T.',
      car: 'Ford F-150',
      service: 'Paint Protection Film',
      date: 'Aug 2026',
      text: 'Film on the hood and bumper before a highway commute. Can’t see the edges at all, and the price matched the quote to the dollar.',
    },
    {
      name: 'Aisha M.',
      car: 'Audi Q5',
      service: 'Express Detail',
      date: 'Nov 2026',
      text: 'In and out on my lunch break basically. Salt stains on the mats are gone and the outside beads water again.',
    },
    {
      name: 'Joel P.',
      car: 'Mazda 3',
      service: 'Full Detail',
      date: 'Oct 2026',
      text: 'Sold my car a week later and the buyer thought it was a dealer car. Easy online booking, they texted to confirm within minutes.',
    },
  ] as { name: string; car: string; text: string; service?: string; date?: string }[],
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
  // Media: placeholders in public/media/auto-detailing-noir-v2/ (copies of the
  // light template's library) — swap for dark stock later, same filenames.
  media: {
    heroVideo: '/media/auto-detailing-noir-v2/hero.mp4',
    heroPoster: '/media/auto-detailing-noir-v2/hero-video-poster.jpg',
    compareBefore: '/media/auto-detailing-noir-v2/compare-before.jpg',
    compareAfter: '/media/auto-detailing-noir-v2/compare-after.jpg',
    gallery: [
      '/media/auto-detailing-noir-v2/gallery-ceramic.jpg',
      '/media/auto-detailing-noir-v2/gallery-interior.jpg',
      '/media/auto-detailing-noir-v2/gallery-headlight.jpg',
      '/media/auto-detailing-noir-v2/gallery-pet.jpg',
      '/media/auto-detailing-noir-v2/gallery-winter.jpg',
      '/media/auto-detailing-noir-v2/gallery-paint.jpg',
    ],
  },
};

export type SiteConfig = typeof site;
