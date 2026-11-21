import Link from 'next/link';

type Props = {
  title: string;
  subtitle?: string;
};

/** Compact page banner for stock pages (about/services/gallery/contact). */
export function PageHeader({ title, subtitle }: Props) {
  return (
    <section className="bg-slate-900 px-4 py-14 text-white sm:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky-300">
          <Link href="/" className="hover:underline">
            Home
          </Link>{' '}
          / {title}
        </p>
        <h1 className="mt-3 text-3xl font-bold sm:text-5xl">{title}</h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-lg text-slate-300">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
