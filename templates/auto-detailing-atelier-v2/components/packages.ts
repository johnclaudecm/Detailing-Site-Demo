// One source of truth for services + prices, shared by ServiceRows, Packages
// and BookingFlow so the page can never quote two different prices.
// `img` = index into site.media.gallery (or a named media key).

export type Option = { id: string; label: string; price: number; from?: boolean; monthly?: boolean };

export type Service = {
  id: string;
  name: string;
  line: string; // one-line description (service rows + cards)
  tag: string; // small pill on the package card
  featured?: boolean; // the one card that gets the accent (best seller)
  time: string;
  img: 'compareAfter' | number;
  options: Option[];
  deposit?: boolean; // coating / PPF: 20% holds the slot
};

export const SERVICES: Service[] = [
  {
    id: 'wash',
    name: 'Signature Wash & Decon',
    line: 'Hand wash, iron and tar removal, clay and a sealant — the right start for any finish.',
    tag: 'Half day',
    time: 'About 3 hours',
    img: 2,
    options: [{ id: 'std', label: 'Signature', price: 149 }],
  },
  {
    id: 'interior',
    name: 'Interior Restoration',
    line: 'Hot-water extraction, steam, leather cleaned and fed. Salt stains out, not covered up.',
    tag: 'Same day',
    time: '4–6 hours',
    img: 1,
    options: [{ id: 'std', label: 'Full interior', price: 249 }],
  },
  {
    id: 'correction',
    name: 'Paint Correction',
    line: 'Measured machine polishing under inspection light to take out swirls, haze and marring.',
    tag: '1–2 days',
    time: '1–2 days',
    img: 5,
    options: [
      { id: '1step', label: '1-step enhancement', price: 549 },
      { id: '2step', label: '2-step correction', price: 899 },
    ],
  },
  {
    id: 'ceramic',
    name: 'Ceramic Coating',
    line: 'Correction, panel prep and a professional coating cured indoors. Salt rinses off for years.',
    tag: 'Most booked',
    featured: true,
    time: 'Drop-off, 2 days',
    img: 0,
    options: [
      { id: '3yr', label: '3-year coating', price: 1199 },
      { id: '7yr', label: '7-year coating', price: 1899 },
    ],
    deposit: true,
  },
  {
    id: 'ppf',
    name: 'Paint Protection Film',
    line: 'Self-healing film on the front clip — bumper, partial hood, fenders and mirrors.',
    tag: 'Invisible armour',
    time: 'Drop-off, 2 days',
    img: 'compareAfter',
    options: [{ id: 'front', label: 'Front clip', price: 1850, from: true }],
    deposit: true,
  },
  {
    id: 'plan',
    name: 'Maintenance Plan',
    line: 'A safe wash and protection top-up every month, so the finish stays exactly as we left it.',
    tag: 'Monthly',
    time: 'About 2 hours / visit',
    img: 4,
    options: [{ id: 'monthly', label: 'Monthly visit', price: 99, monthly: true }],
  },
];

export const money = (n: number) => '$' + n.toLocaleString('en-CA');
export const fromPrice = (s: Service) => Math.min(...s.options.map((o) => o.price));
export const priceLabel = (o: Option) => `${o.from ? 'from ' : ''}${money(o.price)}${o.monthly ? '/mo' : ''}`;
/** Headline price for a service: "from $549" (several options) or its one option's label. */
export const startPrice = (s: Service) => (s.options.length > 1 ? `from ${money(fromPrice(s))}` : priceLabel(s.options[0]));

/** Package card arrow → BookingFlow listens, preselects the service, jumps to step 2. */
export const BOOK_EVENT = 'atelier:book';
export type BookDetail = { serviceId: string };
