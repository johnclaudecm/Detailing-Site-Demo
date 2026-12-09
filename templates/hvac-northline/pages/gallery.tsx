import type { Metadata } from 'next';
import { site } from '@/site-config';
import { PageHeader } from '../components/PageHeader';
import { BOOK, Button } from '../components/ui';

export const metadata: Metadata = {
  title: 'Our work',
  description: `Furnace, AC, heat pump and boiler work by ${site.name} in ${site.area}.`,
};

// Slot order matches site.media.gallery[0–3].
const PHOTOS = [
  { label: 'Heat pump check before winter', span: 'sm:col-span-2 sm:row-span-2' },
  { label: 'Refrigerant pressure test', span: 'sm:col-span-2' },
  { label: 'Radiator valves, older homes', span: '' },
  { label: 'The result: an even, quiet house', span: '' },
];

export default function GalleryPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Our work"
        title={<>Careful work, <span className="text-[var(--cobalt)]">clean floors.</span></>}
        subtitle="Shoe covers on, drop cloths down, photos of what we found and what we fixed emailed to you after every visit."
      />
      <section className="px-5 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid auto-rows-[260px] gap-3 sm:grid-cols-4 sm:auto-rows-[280px]">
            {PHOTOS.map((p, i) =>
              site.media.gallery[i] ? (
                <figure key={p.label} className={`group relative overflow-hidden rounded-3xl ${p.span}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={site.media.gallery[i]} alt={p.label} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none" />
                  <figcaption className="absolute bottom-3 left-3 rounded-full bg-[var(--cream)]/90 px-3 py-1.5 text-sm font-medium backdrop-blur">{p.label}</figcaption>
                </figure>
              ) : null,
            )}
          </div>
          <div className="mt-14 flex justify-center">
            <Button href={BOOK}>{site.ctaOnline}</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
