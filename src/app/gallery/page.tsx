import type { Metadata } from 'next';
import { PageHeader } from '@site-core/components/PageHeader';
import { SectionHeading } from '@site-core/components/SectionHeading';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Recent repairs and shop photos.',
};

// Photo slots — P4 (media pipeline) swaps in real photos from the
// business's socials/Google. Styled placeholders for the template demo.
const PHOTOS = [
  { label: 'Brake job — pads & rotors', span: 'sm:col-span-2 sm:row-span-2' },
  { label: 'Winter tire changeover', span: '' },
  { label: 'Engine bay diagnostic', span: '' },
  { label: 'Oil change in progress', span: '' },
  { label: 'Ontario safety inspection', span: '' },
  { label: 'Suspension work', span: 'sm:col-span-2' },
];

export default function GalleryPage() {
  return (
    <main>
      <PageHeader
        title="Gallery"
        subtitle="A look at the vehicles through our bays."
      />
      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Our work"
            title="Real repairs, real vehicles"
            center
          />
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {PHOTOS.map((photo) => (
              <figure
                key={photo.label}
                className={`grid min-h-36 place-items-center rounded-xl bg-gradient-to-br from-slate-200 to-slate-300 p-4 text-center sm:min-h-44 ${photo.span}`}
              >
                <figcaption className="text-xs font-semibold text-slate-600 sm:text-sm">
                  📷 {photo.label}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-slate-500">
            Photos coming soon — follow along on our socials.
          </p>
        </div>
      </section>
    </main>
  );
}
