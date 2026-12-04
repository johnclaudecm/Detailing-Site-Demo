import { Contours } from './Contours';
import { Label } from './ui';

/** Inner-page banner: contour band, mono eyebrow, condensed italic caps title. */
export function PageHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: React.ReactNode; subtitle?: string }) {
  return (
    <header className="relative isolate overflow-hidden border-b border-[var(--line)] bg-[#141517] px-4 pb-16 pt-20 sm:px-6 sm:pb-20 sm:pt-28">
      <Contours className="text-[var(--accent)]/[0.08]" />
      <div className="mx-auto max-w-[1400px]">
        <Label className="text-[var(--accent)]">{eyebrow}</Label>
        <h1 className="display mt-5 max-w-5xl text-balance text-6xl sm:text-8xl">{title}</h1>
        {subtitle && <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">{subtitle}</p>}
      </div>
    </header>
  );
}
