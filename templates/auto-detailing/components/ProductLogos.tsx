const BRANDS = [
  "Meguiar's",
  'Chemical Guys',
  'Koch-Chemie',
  'Gtechniq',
  'Ceramic Pro',
  'Rupes',
];

/** Professional product brand strip — sits directly under the hero. */
export function ProductLogos() {
  return (
    <section
      aria-label="Professional products we use"
      className="border-b border-slate-200 bg-white px-4 py-6"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 sm:flex-row sm:justify-between sm:gap-8">
        <p className="shrink-0 text-xs font-bold uppercase tracking-widest text-slate-400">
          Professional products only
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 sm:justify-end">
          {BRANDS.map((brand) => (
            <li
              key={brand}
              className="text-sm font-extrabold uppercase tracking-wide text-slate-400 sm:text-base"
            >
              {brand}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
