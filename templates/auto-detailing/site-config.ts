// Demo placeholder business for the auto-detailing template.
// P6 (populate) swaps these values per lead — every page reads from here.
export const site = {
  name: 'North York Auto Spa',
  logo: '✨',
  serviceLabel: 'Auto Detailing',
  tagline:
    'Ceramic coating and full-service auto detailing in North York since 2016.',
  description:
    'Auto detailing in North York, Toronto: hand wash, full interior detail, ceramic coating and paint protection film. Fixed prices in CAD + HST — book online.',
  eyebrow: 'Ceramic coating & detailing specialists · Est. 2016',
  headline: 'Showroom-shine auto detailing in North York, Toronto',
  phone: '416-555-0142',
  email: 'book@northyorkautospa.example',
  address: '5120 Yonge St, North York, ON M2N 5R9',
  area: 'North York',
  city: 'Toronto',
  neighbourhoods: [
    'North York',
    'Etobicoke',
    'Scarborough',
    'Vaughan',
  ],
  rating: 4.9,
  reviewCount: 412,
  licence: 'IDA-certified detailers',
  established: 2016,
  hoursShort: 'Mon–Fri 8–7 · Sat 9–6 · Sun 10–4',
  hours: [
    { days: 'Monday – Friday', time: '8:00 am – 7:00 pm' },
    { days: 'Saturday', time: '9:00 am – 6:00 pm' },
    { days: 'Sunday', time: '10:00 am – 4:00 pm' },
  ],
  ctaOnline: 'See prices & book',
  headerCta: 'Book',
  stickyCta: 'See your price & book',
  social: {
    facebook: '#',
    instagram: '#',
  },
  // Owner strip (noir-style templates; empty = hidden).
  owner: { name: '', role: '', photo: '', quote: '' },
  // Proof: this template shows `reviews` (review strip); awards/brands unused.
  // `populate` fills them from business.yaml — empty = section hidden, so a
  // lead never ships these demo reviews.
  reviews: [
    {
      name: 'Daniel K.',
      car: 'Honda CR-V',
      service: 'Full Detail',
      date: 'Nov 2026',
      text: 'Two kids and a golden retriever — the inside looks like the day we bought it. Paid exactly the price on the website.',
    },
    {
      name: 'Aisha R.',
      car: 'Audi Q5',
      service: 'Ceramic Coating',
      date: 'Oct 2026',
      text: 'Dropped it off Friday, picked it up Saturday. First salty week and it rinsed clean at the coin wash in five minutes.',
    },
    {
      name: 'Tom L.',
      car: 'Ford F-150',
      service: 'Express Detail',
      date: 'Sep 2026',
      text: 'Booked online in a minute, they called back to confirm right away. Truck was done before lunch.',
    },
  ] as { name: string; car: string; text: string; service?: string; date?: string }[],
  awards: [] as string[],
  brands: [] as string[],
  // Media (P4): stock fallback from public/media/<niche>/ — P6 / `sitebuilder
  // media` swaps in the lead's own photos. gallery[] order matches the
  // PHOTOS slot list in pages/gallery.tsx.
  media: {
    heroVideo: '/media/auto-detailing/hero.mp4',
    heroPoster: '/media/auto-detailing/hero-video-poster.jpg',
    compareBefore: '/media/auto-detailing/compare-before.jpg',
    compareAfter: '/media/auto-detailing/compare-after.jpg',
    gallery: [
      '/media/auto-detailing/gallery-ceramic.jpg',
      '/media/auto-detailing/gallery-interior.jpg',
      '/media/auto-detailing/gallery-headlight.jpg',
      '/media/auto-detailing/gallery-pet.jpg',
      '/media/auto-detailing/gallery-winter.jpg',
      '/media/auto-detailing/gallery-paint.jpg',
    ],
  },
};

export type SiteConfig = typeof site;
