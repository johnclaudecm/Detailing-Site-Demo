import { site } from '@/site-config';

/**
 * Three Google-style review cards right under the hero. Reads site.reviews
 * (populate fills them per lead); renders nothing when the list is empty.
 */
export function ReviewStrip() {
  if (site.reviews.length === 0) return null;
  return (
    <section aria-labelledby="reviews-title" className="px-4 py-12 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="reviews-title" className="text-xl font-bold text-slate-900 sm:text-2xl">
            <span className="text-amber-500" aria-hidden>★★★★★</span>{' '}
            {site.rating.toFixed(1)} from {site.reviewCount.toLocaleString('en-CA')} Google reviews
          </h2>
          <p className="text-sm text-slate-500">What {site.area} drivers say</p>
        </div>
        <ul className="-mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {site.reviews.slice(0, 3).map((r) => (
            <li key={r.name} className="flex w-[85%] shrink-0 snap-start flex-col rounded-2xl md:w-auto border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-amber-500" aria-label="5 out of 5 stars">★★★★★</p>
              <blockquote className="mt-2 flex-1 text-sm leading-relaxed text-slate-700">
                “{r.text}”
              </blockquote>
              <p className="mt-4 text-sm font-bold text-slate-900">
                {r.name} <span className="font-normal text-slate-500">· {r.car}</span>
              </p>
              {(r.service || r.date) && (
                <p className="text-xs text-slate-500">
                  {[r.service, r.date].filter(Boolean).join(' · ')}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
