type Props = {
  items: string[];
};

/** Perks strip under the hero: warranty, shuttle, loaner, financing... */
export function TrustStrip({ items }: Props) {
  return (
    <section aria-label="Why choose us" className="border-b border-slate-200 bg-slate-50">
      <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 py-4 text-sm font-semibold text-slate-700">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <span aria-hidden className="text-[var(--accent)]">✓</span>
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
