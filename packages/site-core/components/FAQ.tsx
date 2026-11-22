import { SectionHeading } from './SectionHeading';

type Item = {
  question: string;
  answer: string;
};

/** FAQ accordion using native <details> — works with zero JS.
 *  Items are passed by each niche template (no cross-niche defaults). */
export function FAQ({ items }: { items: Item[] }) {
  return (
    <section id="faq" className="bg-slate-50 px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Good to know"
          title="Frequently asked questions"
          center
        />
        <div className="mt-8 space-y-3">
          {items.map((item) => (
            <details
              key={item.question}
              className="group rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                {item.question}
                <span
                  aria-hidden
                  className="text-xl text-[var(--accent)] transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
