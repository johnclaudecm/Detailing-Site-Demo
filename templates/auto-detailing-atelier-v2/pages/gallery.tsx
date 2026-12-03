import type { Metadata } from 'next';
import { site } from '@/site-config';
import { PageHeader } from '../components/PageHeader';
import { BeforeAfter } from '../components/BeforeAfter';
import { Reveal } from '../components/Reveal';

export const metadata: Metadata = {
  title: 'Work',
  description: `Recent correction, coating and detailing work by ${site.name} in ${site.area}.`,
};

// Slot order matches site.media.gallery[].
const PHOTOS = [
  { label: 'Ceramic coating', span: 'sm:col-span-2 sm:row-span-2' },
  { label: 'Interior restoration', span: '' },
  { label: 'Signature wash', span: '' },
  { label: 'Pet hair extraction', span: '' },
  { label: 'Winter salt recovery', span: '' },
  { label: 'Paint correction', span: 'sm:col-span-3' },
];

export default function GalleryPage() {
  return (
    <main>
      <PageHeader eyebrow="Recent work" title={<>Cars from <em className="italic">the atelier.</em></>} subtitle="A few recent visits — and one before and after you can drag across." />
      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid auto-rows-[220px] gap-3 sm:grid-cols-4 sm:auto-rows-[240px]">
            {PHOTOS.map((p, i) =>
              site.media.gallery[i] ? (
                <figure key={p.label} className={`tile relative overflow-hidden rounded-xl bg-[var(--ink)] ${p.span}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={site.media.gallery[i]} alt={p.label} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  <figcaption className="tile-cap absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-xs font-semibold uppercase tracking-[0.2em] text-white">
                    / {p.label}
                  </figcaption>
                </figure>
              ) : null,
            )}
          </div>
          <Reveal className="mx-auto mt-20 max-w-5xl">
            <BeforeAfter />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
