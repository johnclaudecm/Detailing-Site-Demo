// One source of truth for services + starting prices, shared by ServiceCards
// and BookingFlow so the cards and the booking step can never disagree.

export type Service = {
  id: string;
  name: string;
  description: string;
  price: string;
  /** false = booking only (winter tires has its own featured band). */
  card?: boolean;
};

export const SERVICES: Service[] = [
  { id: 'oil', name: 'Oil change', description: 'Full synthetic or conventional, filter, fluid top-up, 21-point check.', price: 'from $64.99' },
  { id: 'brakes', name: 'Brake service', description: 'Pads, rotors, calipers — inspected free, replaced when needed.', price: 'from $149.99' },
  { id: 'tires', name: 'Tires', description: 'Seasonal changeover, mounting, balancing, puncture repair.', price: 'from $89.99' },
  { id: 'winter', name: 'Winter tire changeover', description: 'Mounting, balancing and seasonal storage.', price: 'from $79.99', card: false },
  { id: 'diag', name: 'Diagnostics', description: 'Check-engine lights, electrical faults, no-start issues.', price: 'from $110.00' },
  { id: 'safety', name: 'Ontario safety inspection', description: 'Full safety standard certificate for used vehicles.', price: '$139.99' },
  { id: 'battery', name: 'Batteries & electrical', description: 'Battery testing and replacement, alternators, starters.', price: 'from $79.99' },
];

/** Card "Book" button → BookingFlow listens, preselects, jumps to vehicle. */
export const BOOK_EVENT = 'repair:book';
export const bookService = (id: string) => {
  window.dispatchEvent(new CustomEvent<string>(BOOK_EVENT, { detail: id }));
  document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
