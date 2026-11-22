import type { Metadata } from 'next';
import { PageHeader } from '@site-core/components/PageHeader';
import { SectionHeading } from '@site-core/components/SectionHeading';
import { site } from '../site-config';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Recent details and before/after results from North York Auto Spa.',
};

// Photo slots — order matches site.media.gallery (stock fallback, P4).
// `sitebuilder media` / P6 replaces the files per lead.
const PHOTOS = [
  { label: 'Ceramic coating — before & after', span: 'sm:col-span-2 sm:row-span-2' },
  { label: 'Full interior detail', span: '' },
  { label: 'Headlight restoration', span: '' },
  { label: 'Pet hair extraction', span: '' },
  { label: 'Winter salt recovery', span: '' },
  { label: 'Paint correction', span: 'sm:col-span-2' },
];

export default function GalleryPage() {
  return (
    <main>
      <PageHeader
        title="Gallery"
        subtitle="The gloss we leave behind."
      />
      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Our work"
            title="Real details, real vehicles"
            center
          />
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {PHOTOS.map((photo, i) => (
              <figure
                key={photo.label}
                className={`relative min-h-36 overflow-hidden rounded-xl sm:min-h-44 ${photo.span}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={site.media.gallery[i]}
                  alt={photo.label}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-2.5 pt-7 text-left text-xs font-semibold text-white sm:p-3 sm:pt-8 sm:text-sm">
                  {photo.label}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-slate-500">
            Follow along on our socials for the latest.
          </p>
        </div>
      </section>
    </main>
  );
}
