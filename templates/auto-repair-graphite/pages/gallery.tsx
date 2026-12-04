import type { Metadata } from 'next';
import { site } from '@/site-config';
import { PageHeader } from '../components/PageHeader';
import { Button } from '../components/ui';

export const metadata: Metadata = {
  title: 'The shop',
  description: `Inside ${site.name}: six bays in ${site.area}, licensed technicians and factory-level tools.`,
};

// Slot order matches site.media.gallery[0–5].
const PHOTOS = [
  { label: 'Brakes', span: 'sm:col-span-2 sm:row-span-2' },
  { label: 'The bays', span: '' },
  { label: 'Engine work', span: '' },
  { label: 'Parts wall', span: '' },
  { label: 'On the lift', span: '' },
  { label: 'Handover', span: 'sm:col-span-2' },
];

export default function GalleryPage() {
  return (
    <main>
      <PageHeader
        eyebrow="The shop"
        title={<>Six bays. <span className="text-[var(--accent)]">No mystery.</span></>}
        subtitle="Come and see where your car goes. Clean bays, proper lifts and the scan tools to do the job right."
      />
      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid auto-rows-[240px] gap-px bg-[var(--line)] sm:grid-cols-4 sm:auto-rows-[260px]">
            {PHOTOS.map((p, i) =>
              site.media.gallery[i] ? (
                <figure key={p.label} className={`group relative overflow-hidden bg-[var(--graphite-2)] ${p.span}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={site.media.gallery[i]} alt={p.label} loading="lazy" decoding="async" className="photo-grade h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none" />
                  <figcaption className="mono-label absolute bottom-0 left-0 bg-[var(--graphite)] px-3 py-2 text-[var(--bone)]">
                    <span className="text-[var(--accent)]">{String(i + 1).padStart(2, '0')}</span> {p.label}
                  </figcaption>
                </figure>
              ) : null,
            )}
          </div>
          <div className="mt-14 flex justify-center">
            <Button href="/#book">{site.ctaOnline}</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
