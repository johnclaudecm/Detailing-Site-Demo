// Booking time slots read from the shop's own opening hours (site.hours).
// Used by the light templates' booking flows; noir keeps its own copy.

type Hours = readonly { days: string; time: string }[];

/** Local date as YYYY-MM-DD (toISOString is UTC → wrong day at night). */
export const today = () => new Date().toLocaleDateString('en-CA');

// Start hours (24h); each day only shows the ones inside its opening hours.
const SLOT_HOURS = [8, 9, 10, 11, 13, 14, 15, 16];
export const slotLabel = (h: number) => `${h % 12 || 12}:00 ${h < 12 ? 'AM' : 'PM'}`;

const DAY = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

/**
 * Opening hours for a weekday (0 = Sun), e.g.
 * { days: 'Monday – Friday', time: '8:00 am – 6:00 pm' } → [8, 18].
 * 'closed' when that day says Closed; null when unparseable (show every slot).
 */
export function openHours(hours: Hours, day: number): [number, number] | 'closed' | null {
  for (const h of hours) {
    const d = h.days.toLowerCase().match(/sun|mon|tue|wed|thu|fri|sat/g) ?? [];
    const idx = d.map((x) => DAY.indexOf(x));
    const hit = idx.length === 2 && /[–-]|to/.test(h.days) ? day >= idx[0] && day <= idx[1] : idx.includes(day);
    if (!hit) continue;
    if (/closed/i.test(h.time)) return 'closed';
    const t = [...h.time.matchAll(/(\d{1,2})(?::\d\d)?\s*(am|pm)/gi)].map(
      ([, n, ap]) => (+n % 12) + (ap.toLowerCase() === 'pm' ? 12 : 0),
    );
    return t.length === 2 ? [t[0], t[1]] : null;
  }
  return null;
}

/** Slot labels for a YYYY-MM-DD date: inside opening hours, past hours hidden today. */
export function slotsFor(hours: Hours, date: string): string[] {
  if (!date) return SLOT_HOURS.map(slotLabel);
  const open = openHours(hours, new Date(date + 'T12:00').getDay());
  if (open === 'closed') return [];
  const nowHour = date === today() ? new Date().getHours() : -1;
  return SLOT_HOURS.filter((h) => h > nowHour && (!open || (h >= open[0] && h < open[1]))).map(slotLabel);
}

/** Message when a picked date has no slots (closed / all past), else ''. */
export function dateNote(hours: Hours, date: string): string {
  if (!date || slotsFor(hours, date).length > 0) return '';
  return openHours(hours, new Date(date + 'T12:00').getDay()) === 'closed'
    ? 'We’re closed that day — pick another one.'
    : 'No times left that day — pick another one.';
}
