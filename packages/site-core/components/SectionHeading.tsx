type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
};

/** Standard section heading: accent eyebrow, bold title, optional subtitle. */
export function SectionHeading({ eyebrow, title, subtitle, center }: Props) {
  return (
    <div className={center ? 'text-center' : ''}>
      {eyebrow && (
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base text-slate-600 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
