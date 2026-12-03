import { SERVICES, startPrice } from './packages';
import { Arrow, imgOf } from './ui';

/** Numbered full-width service rows, each with a faint photo behind it (ref 3).
 *  Shows the starting price; full packages live in the cards below. */
export function ServiceRows() {
  return (
    <ol className="grid gap-3">
      {SERVICES.map((s, i) => (
        <li key={s.id}>
          <a
            href="#packages"
            className="service-row group relative grid min-h-20 grid-cols-1 items-center gap-x-4 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--paper)] px-4 py-5 sm:px-6 md:grid-cols-[3rem_minmax(0,17rem)_1px_1fr_auto_auto] md:gap-x-6"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgOf(s)} alt="" loading="lazy" decoding="async" className="row-photo pointer-events-none absolute inset-0 h-full w-full object-cover" />
            <span className="relative hidden text-xs tabular-nums md:block text-[var(--accent)]">{String(i + 1).padStart(2, '0')}</span>
            <span className="relative">
              <span className="font-display block text-2xl leading-tight sm:text-[1.7rem]">{s.name}</span>
              <span className="mt-1 block text-sm tabular-nums text-[var(--accent)] md:hidden">{startPrice(s)} + HST</span>
              <span className="mt-1 block text-pretty text-[15px] leading-relaxed text-[var(--muted)] md:hidden">{s.line}</span>
            </span>
            <span aria-hidden className="relative hidden h-8 bg-[var(--line)] md:block" />
            <span className="relative hidden text-[15px] leading-relaxed text-[var(--muted)] md:block">{s.line}</span>
            <span className="relative hidden whitespace-nowrap text-sm tabular-nums text-[var(--accent)] md:block">{startPrice(s)}</span>
            <span className="row-arrow relative hidden h-10 w-10 md:grid place-items-center rounded-full border border-[var(--line)] bg-[var(--paper)]">
              <Arrow />
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}
