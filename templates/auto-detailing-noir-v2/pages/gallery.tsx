import type { Metadata } from 'next';
import { site } from '@/site-config';
import { PageHeader } from '../components/PageHeader';
import { BeforeAfter } from '../components/BeforeAfter';
import { Reveal } from '../components/Reveal';

export const metadata: Metadata = {
  title: 'Gallery',
  description: `Recent ceramic coating, correction and detailing work by ${site.name} in ${site.area}.`,
};

// Slot order matches site.media.gallery[].
const PHOTOS = [
  { label: 'Ceramic coating', span: 'sm:col-span-2 sm:row-span-2' },
  { label: 'Interior restoration', span: '' },
  { label: 'Headlight restoration', span: '' },
  { label: 'Pet hair extraction', span: '' },
  { label: 'Winter salt recovery', span: '' },
  { label: 'Paint correction', span: 'sm:col-span-4' },
];

export default function GalleryPage() {
  return (
    <main className="bg-black">
      <PageHeader eyebrow="Recent work" title="The gallery" subtitle="Real cars from our studio — tap through the before and after." />
      <section className="px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid auto-rows-[180px] gap-4 sm:grid-cols-4 sm:auto-rows-[220px]">
            {PHOTOS.map((p, i) =>
              site.media.gallery[i] ? (
                <figure key={p.label} className={`group relative overflow-hidden rounded-md border border-white/15 transition-colors duration-200 hover:border-[var(--accent)] ${p.span}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={site.media.gallery[i]} alt={p.label} width={800} height={600} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 motion-safe:group-hover:scale-105" />
                  <figcaption className="font-display absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-4 text-xs text-white">
                    {p.label}
                  </figcaption>
                </figure>
              ) : null,
            )}
          </div>
          <Reveal className="mx-auto mt-16 max-w-3xl">
            <BeforeAfter />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
