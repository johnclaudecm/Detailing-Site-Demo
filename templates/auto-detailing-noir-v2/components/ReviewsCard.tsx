import { site } from '@/site-config';

/** Google rating + 3 reviews, all visible. Skips reviews[0] when it can: Pricing quotes that one (critique r6 #2). */
export function ReviewsCard() {
  return (
    <div className="rounded-md border border-white/15 bg-[var(--noir-card)] p-5">
      <div className="border-b border-white/10 pb-5 text-center">
        <p className="text-lg font-bold text-white">
          <span className="text-[#4285F4]">G</span>
          <span className="text-[#EA4335]">o</span>
          <span className="text-[#FBBC05]">o</span>
          <span className="text-[#4285F4]">g</span>
          <span className="text-[#34A853]">l</span>
          <span className="text-[#EA4335]">e</span> Reviews
        </p>
        <p className="mt-1 text-2xl font-extrabold text-white">
          {site.rating.toFixed(1)}{' '}
          <span className="text-xl text-amber-400" aria-hidden>★★★★★</span>
        </p>
        <p className="text-xs text-slate-300">
          {site.reviewCount.toLocaleString('en-CA')} reviews
        </p>
      </div>
      <ul className="divide-y divide-white/10">
        {(site.reviews.length > 3 ? site.reviews.slice(1, 4) : site.reviews.slice(0, 3)).map((r) => (
          <li key={r.name}>
            <figure className="py-4 last:pb-0">
              <div className="flex items-center gap-3">
                <span className="clip-hex grid h-9 w-10 shrink-0 place-items-center bg-[var(--accent)] text-sm font-bold text-black" aria-hidden>
                  {r.name[0]}
                </span>
                <figcaption className="min-w-0 flex-1">
                  <span className="block font-bold text-white">{r.name}</span>
                  <span className="block truncate text-xs text-slate-300">{r.service ? `${r.service} · ${r.car}` : r.car}</span>
                </figcaption>
                <span className="text-sm text-amber-400" aria-hidden>★★★★★</span>
              </div>
              <blockquote className="mt-2 text-sm leading-relaxed text-slate-200">“{r.text}”</blockquote>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
