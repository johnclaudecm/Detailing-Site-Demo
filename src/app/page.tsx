import { Hero } from '@site-core/components/Hero';
import { TrustStrip } from '@site-core/components/TrustStrip';

// Placeholder homepage — replaced per-lead in P6 (populate).
export default function Home() {
  return (
    <main>
      <Hero
        headline="Your shop name — Neighbourhood auto repair"
        subline="Licensed 310S technicians · Serving Toronto"
        reviewCount={0}
        rating={0}
        phone="416-555-0100"
        address="Toronto, ON"
        hours="Mon–Fri 8:00–6:00"
        ctaLabel="Book online & save $10"
        ctaHref="#book"
      />
      <TrustStrip
        items={['Warranty', 'Shuttle', 'Loaner', 'Financing']}
      />
    </main>
  );
}
