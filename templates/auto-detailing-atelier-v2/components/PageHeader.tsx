/** Inner-page banner: cream, eyebrow + big thin serif title. Top padding clears the floating nav. */
export function PageHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: React.ReactNode; subtitle?: string }) {
  return (
    <header className="border-b border-[var(--line)] px-5 pb-16 pt-36 sm:px-8 sm:pb-20 sm:pt-44">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow text-[var(--accent)]">{eyebrow}</p>
        <h1 className="font-display mt-5 max-w-4xl text-balance text-5xl leading-[1.02] sm:text-7xl">{title}</h1>
        {subtitle && <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">{subtitle}</p>}
      </div>
    </header>
  );
}
