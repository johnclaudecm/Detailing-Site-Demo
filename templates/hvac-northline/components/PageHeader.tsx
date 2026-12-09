import { Eyebrow } from './ui';

/** Inner-page banner: frost-tinted band that warms to amber at the right edge — the hero's end state, held still. */
export function PageHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: React.ReactNode; subtitle?: string }) {
  return (
    <header className="page-header -mt-[4.75rem] px-5 pb-14 pt-36 sm:px-6 sm:pb-20 sm:pt-44">
      <div className="mx-auto max-w-[1400px]">
        <Eyebrow className="text-[var(--muted)]">{eyebrow}</Eyebrow>
        <h1 className="display mt-5 max-w-5xl text-balance text-[clamp(3rem,9vw,6.5rem)]">{title}</h1>
        {subtitle && <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-[var(--muted)]">{subtitle}</p>}
      </div>
    </header>
  );
}
