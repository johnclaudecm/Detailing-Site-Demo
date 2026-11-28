// Demo placeholder business for the auto-repair template.
// P6 (populate) swaps these values per lead — every page reads from here.
export const site = {
  name: 'Scarborough Auto Clinic',
  logo: '🔧',
  serviceLabel: 'Auto Repair',
  tagline:
    'Licensed 310S auto repair serving Scarborough and the greater Toronto area since 2009.',
  description:
    'Licensed 310S auto repair in Scarborough, Toronto. Oil changes, brakes, tires and winter tire changeover. Book online and save $10.',
  eyebrow: 'Licensed 310S technicians · Est. 2009',
  headline: 'Honest auto repair in Scarborough, Toronto',
  phone: '416-555-0100',
  email: 'service@scarboroughauto.example',
  address: '4220 Kingston Rd, Scarborough, ON M1E 0A1',
  area: 'Scarborough',
  city: 'Toronto',
  neighbourhoods: [
    'Scarborough',
    'East York',
    'North York',
    'Pickering',
    'Etobicoke',
  ],
  rating: 4.8,
  reviewCount: 2355,
  licence: '310S',
  established: 2009,
  hoursShort: 'Mon–Fri 8–6 · Sat 9–4',
  hours: [
    { days: 'Monday – Friday', time: '8:00 am – 6:00 pm' },
    { days: 'Saturday', time: '9:00 am – 4:00 pm' },
    { days: 'Sunday', time: 'Closed' },
  ],
  ctaOnline: 'Book online & save $10',
  headerCta: 'Book',
  stickyCta: 'See your price & book',
  social: {
    facebook: '#',
    instagram: '#',
  },
  // Owner strip (noir-style templates; empty = hidden).
  owner: { name: '', role: '', photo: '', quote: '' },
  // Proof (noir-style templates show these; light templates ignore them).
  // `populate` fills them from business.yaml — empty = section hidden.
  reviews: [] as { name: string; car: string; text: string; service?: string; date?: string }[],
  awards: [] as string[],
  brands: [] as string[],
  // Media (P4): shape must match every niche's site-config (the build
  // type-checks ALL templates against the ACTIVE config). auto-repair has no
  // stock library yet — `sitebuilder media` fills these when it does.
  media: {
    heroVideo: '',
    heroPoster: '',
    compareBefore: '',
    compareAfter: '',
    gallery: [] as string[],
  },
};

export type SiteConfig = typeof site;
