import { Pill } from './ui';

/** Inner-page banner: hex grid + glow, display-font title. */
export function PageHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <header className="hex-bg relative overflow-hidden border-b border-white/10 px-4 py-20 sm:py-24">
      <div className="noir-glow absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
      <div className="relative mx-auto max-w-7xl">
        <Pill>{eyebrow}</Pill>
        <h1 className="font-display mt-5 max-w-3xl text-3xl leading-tight text-white sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">{subtitle}</p>}
      </div>
    </header>
  );
}
