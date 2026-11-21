import { SectionHeading } from './SectionHeading';

type Item = {
  question: string;
  answer: string;
};

const DEFAULT_ITEMS: Item[] = [
  {
    question: 'Do I need an appointment?',
    answer:
      'Walk-ins are welcome, but booking online saves you $10 and guarantees your slot — you will not be waiting in a lobby while other cars are serviced first.',
  },
  {
    question: 'Are your technicians licensed?',
    answer:
      'Every technician is a licensed 310S-certified mechanic in good standing with the Ontario College of Trades. Vehicles that pass our inspection come with a valid Ontario Safety Standards Certificate.',
  },
  {
    question: 'What warranty do you offer?',
    answer:
      'Parts and labour are covered for 24 months or 40,000 km, whichever comes first. If something we repaired fails in that window, bring it back — no charge, no argument.',
  },
  {
    question: 'Which areas do you serve?',
    answer:
      'Scarborough, East York, North York, Pickering and Etobicoke. Most of our customers are within a 15-minute drive of the shop on Kingston Road.',
  },
  {
    question: 'Do you work on hybrids and EVs?',
    answer:
      'Yes. We service hybrid and electric vehicles for brakes, suspension, tires, cooling systems and 12V batteries. High-voltage work is handled by our EV-certified tech.',
  },
];

/** FAQ accordion using native <details> — works with zero JS. */
export function FAQ({ items = DEFAULT_ITEMS }: { items?: Item[] }) {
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
