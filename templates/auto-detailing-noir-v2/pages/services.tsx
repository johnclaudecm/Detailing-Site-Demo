import type { Metadata } from 'next';
import { site } from '@/site-config';
import { PageHeader } from '../components/PageHeader';
import { Pricing } from '../components/Pricing';
import { Reveal } from '../components/Reveal';
import { CtaButton } from '../components/ui';

export const metadata: Metadata = {
  title: 'Services & prices',
  description: `Ceramic coating, PPF, paint correction and detailing in ${site.area}, ${site.city}. Fixed prices in CAD + HST.`,
};

const SERVICES = [
  { title: 'Ceramic coating', slot: 0, body: 'Decontamination, single-stage correction and a professional coating cured indoors. Years of gloss; salt and grime rinse straight off.' },
  { title: 'Interior restoration', slot: 1, body: 'Hot-water extraction, steam on vents and seams, leather cleaned and conditioned. Salt stains and kid-and-dog mess come out — not covered up.' },
  { title: 'Headlight restoration', slot: 2, body: 'Wet-sanded, polished and UV-sealed so cloudy lenses stay clear — brighter at night, sharper in photos.' },
  { title: 'Pet hair removal', slot: 3, body: 'Rubber-bladed and compressed-air extraction pulls embedded fur out of carpets, seats and the cargo area.' },
  { title: 'Salt & winter care', slot: 4, body: 'Undercarriage rinse, wheel wells, salt-stain extraction and a sealant top-up — November to April.' },
  { title: 'Paint correction', slot: 5, body: 'Machine polishing in measured stages to remove swirls, haze and light scratches before protection goes on.' },
];

export default function ServicesPage() {
  return (
    <main className="bg-black">
      <PageHeader eyebrow="What we do" title="Services built to protect" subtitle={`Every service is done indoors in ${site.area} by certified technicians — fixed price, approved before we start.`} />
      <section className="px-4 py-20">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 90}>
              <article className="group h-full overflow-hidden rounded-md border border-white/15 bg-[var(--noir-card)] transition-colors duration-200 hover:border-[var(--accent)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={site.media.gallery[s.slot]} alt={s.title} width={800} height={500} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover transition duration-700 motion-safe:group-hover:scale-105" />
                <div className="p-6">
                  <h2 className="font-display flex items-center gap-3 text-sm text-white">
                    <span className="clip-hex block h-3.5 w-4 shrink-0 bg-[var(--accent)]" aria-hidden /> {s.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{s.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <Pricing />
      <div className="flex justify-center bg-black pb-24">
        <CtaButton href="/#book">{site.ctaOnline}</CtaButton>
      </div>
    </main>
  );
}
