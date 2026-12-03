'use client';

import { useEffect, useState } from 'react';
import { site } from '@/site-config';
import { BOOK_EVENT, SERVICES, fromPrice, money, priceLabel, type BookDetail } from './packages';
import { sms, tel } from './ui';

// local date as YYYY-MM-DD (toISOString would be UTC → wrong day at night)
const today = () => new Date().toLocaleDateString('en-CA');

// Drop-off start hours (24h); each day only shows the ones inside its opening hours.
const SLOT_HOURS = [8, 9, 10, 11, 13, 14, 15, 16];
const FLEX = 'Flexible'; // no date/time needed; we text the next opening
const slotLabel = (h: number) => `${h % 12 || 12}:00 ${h < 12 ? 'AM' : 'PM'}`;

const DAY = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
/**
 * Opening hours for a weekday (0 = Sun) read from site.hours, e.g.
 * { days: 'Tuesday – Friday', time: '8:00 am – 6:00 pm' } → [8, 18].
 * 'closed' when that day says Closed; null when unparseable or "By
 * appointment" (show every slot).
 */
function openHours(day: number): [number, number] | 'closed' | null {
  for (const h of site.hours) {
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

function slotsFor(date: string): number[] {
  if (!date) return SLOT_HOURS;
  const hours = openHours(new Date(date + 'T12:00').getDay());
  if (hours === 'closed') return [];
  const nowHour = date === today() ? new Date().getHours() : -1;
  return SLOT_HOURS.filter((h) => h > nowHour && (!hours || (h >= hours[0] && h < hours[1])));
}

const STEPS = ['Service', 'Vehicle', 'Day & time', 'Contact', 'Confirm'];

type Form = { serviceId: string; optionId: string; vehicle: string; date: string; time: string; name: string; phone: string; email: string; notes: string };
const EMPTY: Form = { serviceId: '', optionId: '', vehicle: '', date: '', time: '', name: '', phone: '', email: '', notes: '' };

const field =
  'w-full rounded-lg border border-[var(--line)] bg-white px-3.5 py-3 text-base text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20';
const choice = (on: boolean) =>
  `flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors duration-200 ${
    on ? 'border-[var(--accent)] bg-[var(--accent)]/[0.06] ring-1 ring-[var(--accent)]' : 'border-[var(--line)] bg-white hover:border-[var(--ink)]/40'
  }`;
const chip = (on: boolean) =>
  `min-h-11 rounded-lg border px-2 text-sm transition-colors duration-200 ${
    on ? 'border-[var(--accent)] bg-[var(--accent)] text-white' : 'border-[var(--line)] bg-white hover:border-[var(--ink)]/40'
  }`;
const link = 'font-medium text-[var(--accent)] underline underline-offset-4';

/**
 * 5-step booking: service → option + vehicle → day & time (or flexible) →
 * contact → confirm. Fixed price shown as you go; 20% deposit noted for
 * coating / PPF. Static export: submit shows an in-page confirmation.
 */
export function BookingFlow() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Form>(EMPTY);
  const [sent, setSent] = useState(false);
  const [dateNote, setDateNote] = useState('');
  const set = (patch: Partial<Form>) => setForm((f) => ({ ...f, ...patch }));

  const pickService = (id: string) => {
    const s = SERVICES.find((x) => x.id === id);
    set({ serviceId: id, optionId: s && s.options.length === 1 ? s.options[0].id : '' });
  };

  // Package card → preselect the service, jump to Vehicle.
  useEffect(() => {
    const onBook = (e: Event) => {
      pickService((e as CustomEvent<BookDetail>).detail.serviceId);
      setSent(false);
      setStep(1);
    };
    window.addEventListener(BOOK_EVENT, onBook);
    return () => window.removeEventListener(BOOK_EVENT, onBook);
  }, []);

  const svc = SERVICES.find((s) => s.id === form.serviceId);
  const opt = svc?.options.find((o) => o.id === form.optionId);
  const deposit = svc?.deposit && opt ? Math.round(opt.price * 0.2) : 0;
  const phoneOk = form.phone.replace(/\D/g, '').length >= 10;
  const when = form.time === FLEX || !form.time ? 'next opening — we’ll text you' : `${form.date} at ${form.time}`;

  const ok = [!!svc, !!opt, form.time === FLEX || (!!form.date && !!form.time), !!form.name.trim() && phoneOk, true][step];
  const hint = ['Choose a service', 'Choose an option', 'Pick a date and time, or “I’m flexible”', 'Add your name and a 10-digit phone', ''][step];

  if (sent) {
    return (
      <div id="book" role="status" className="scroll-mt-28 rounded-2xl bg-white p-8 text-center ring-1 ring-[var(--line)] sm:p-12">
        <p className="font-display text-5xl text-[var(--accent)]">Thank you, {form.name.trim().split(' ')[0]}.</p>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-[var(--muted)]">
          We’ll text {form.phone} within the hour (during studio hours) to confirm your {svc?.name}
          {opt && svc && svc.options.length > 1 ? ` (${opt.label})` : ''} — {when}.
        </p>
        {deposit > 0 && (
          <p className="mx-auto mt-4 max-w-md rounded-lg bg-[var(--cream)] p-3 text-sm">
            A 20% deposit ({money(deposit)}) holds your slot — we’ll text a secure link. It comes off your final invoice.
          </p>
        )}
      </div>
    );
  }

  return (
    <div id="book" className="scroll-mt-28 rounded-2xl bg-white p-5 ring-1 ring-[var(--line)] sm:p-10">
      {/* Progress: thin segmented line + step label */}
      <div className="flex items-center justify-between text-sm">
        <p>
          <span className="tabular-nums text-[var(--accent)]">{String(step + 1).padStart(2, '0')}</span>
          <span className="text-[var(--muted)]"> / 05 · </span>
          {STEPS[step]}
        </p>
        {opt && (
          <p className="tabular-nums text-[var(--muted)]">
            {priceLabel(opt)} <span className="hidden sm:inline">+ HST</span>
          </p>
        )}
      </div>
      <ol className="mt-3 grid grid-cols-5 gap-1.5" aria-label="Booking progress">
        {STEPS.map((l, i) => (
          <li key={l} aria-current={i === step ? 'step' : undefined} className={`h-0.5 rounded-full transition-colors duration-500 ${i <= step ? 'bg-[var(--accent)]' : 'bg-[var(--line)]'}`}>
            <span className="sr-only">{`Step ${i + 1}: ${l}${i < step ? ' (done)' : ''}`}</span>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <fieldset className="mt-8">
          <legend className="font-display text-3xl">What can we do for your car?</legend>
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <label key={s.id} className={choice(form.serviceId === s.id)}>
                <input type="radio" name="service" checked={form.serviceId === s.id} onChange={() => pickService(s.id)} className="accent-[var(--accent)]" />
                <span className="flex-1">{s.name}</span>
                <span className="whitespace-nowrap text-sm tabular-nums text-[var(--muted)]">
                  {s.options.length > 1 ? `from ${money(fromPrice(s))}` : priceLabel(s.options[0])}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {step === 1 && svc && (
        <fieldset className="mt-8">
          <legend className="font-display text-3xl">{svc.name}</legend>
          <p className="mt-1 text-sm text-[var(--muted)]">{svc.time} · fixed price, approved before we start.</p>
          <div className="mt-5 grid gap-2.5">
            {svc.options.map((o) => (
              <label key={o.id} className={choice(form.optionId === o.id)}>
                <input type="radio" name="option" checked={form.optionId === o.id} onChange={() => set({ optionId: o.id })} className="accent-[var(--accent)]" />
                <span className="flex-1">{o.label}</span>
                <span className="whitespace-nowrap text-sm tabular-nums">{priceLabel(o)}</span>
              </label>
            ))}
          </div>
          <label className="mt-5 block">
            <span className="mb-1.5 block text-sm text-[var(--muted)]">Your car (optional)</span>
            <input type="text" value={form.vehicle} onChange={(e) => set({ vehicle: e.target.value })} placeholder="e.g. 2022 BMW X5, black" className={field} />
          </label>
        </fieldset>
      )}

      {step === 2 && (
        <fieldset className="mt-8">
          <legend className="font-display text-3xl">Pick a day &amp; time</legend>
          <p className="mt-1 text-sm text-[var(--muted)]">Or tap “I’m flexible” and we’ll text you the next opening.</p>
          <label className="mt-5 block max-w-xs">
            <span className="mb-1.5 block text-sm text-[var(--muted)]">Date</span>
            <input
              type="date"
              value={form.date}
              min={today()}
              onChange={(e) => {
                const d = e.target.value;
                if (d && slotsFor(d).length === 0) {
                  setDateNote(openHours(new Date(d + 'T12:00').getDay()) === 'closed' ? 'We’re closed that day — pick another one.' : 'No times left that day — pick another one.');
                  return set({ date: '', time: '' });
                }
                setDateNote('');
                set({ date: d, time: slotsFor(d).map(slotLabel).includes(form.time) ? form.time : '' });
              }}
              className={field}
            />
          </label>
          {dateNote && <p className="mt-2 text-sm text-[#8a3b12]" role="alert">{dateNote}</p>}
          <p className="mt-5 text-sm text-[var(--muted)]">{deposit ? 'Preferred drop-off' : 'Preferred time'}</p>
          <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
            {slotsFor(form.date).map(slotLabel).map((t) => (
              <button key={t} type="button" onClick={() => set({ time: t })} aria-pressed={form.time === t} className={chip(form.time === t)}>
                {t}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => { setDateNote(''); set({ date: '', time: FLEX }); }} aria-pressed={form.time === FLEX} className={`mt-3 w-full ${chip(form.time === FLEX)}`}>
            I’m flexible — text me the next opening
          </button>
        </fieldset>
      )}

      {step === 3 && (
        <fieldset className="mt-8">
          <legend className="font-display text-3xl">Where do we text your confirmation?</legend>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm text-[var(--muted)]">Name *</span>
              <input type="text" value={form.name} onChange={(e) => set({ name: e.target.value })} autoComplete="name" className={field} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm text-[var(--muted)]">Phone *</span>
              <input type="tel" inputMode="tel" value={form.phone} onChange={(e) => set({ phone: e.target.value })} autoComplete="tel" className={field} />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-sm text-[var(--muted)]">Email (optional)</span>
              <input type="email" value={form.email} onChange={(e) => set({ email: e.target.value })} autoComplete="email" className={field} />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-sm text-[var(--muted)]">Anything we should know? (optional)</span>
              <textarea value={form.notes} onChange={(e) => set({ notes: e.target.value })} rows={3} placeholder="Stone chips on the hood, garage height limit…" className={field} />
            </label>
          </div>
        </fieldset>
      )}

      {step === 4 && svc && opt && (
        <div className="mt-8">
          <h3 className="font-display text-3xl">Look right?</h3>
          <dl className="mt-5 divide-y divide-[var(--line)] border-y border-[var(--line)] text-sm">
            {[
              ['Service', svc.options.length > 1 ? `${svc.name} · ${opt.label}` : svc.name],
              ['Vehicle', form.vehicle || '—'],
              ['When', when],
              ['Contact', `${form.name} · ${form.phone}`],
              ['Price', `${priceLabel(opt)} + HST`],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 py-3">
                <dt className="text-[var(--muted)]">{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-[var(--muted)]">
            {deposit > 0 ? `A 20% deposit (${money(deposit)}) holds the slot — we text a secure link after confirming. ` : ''}
            Nothing is paid online.
          </p>
        </div>
      )}

      <div className="mt-8 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          className={`min-h-12 rounded-full border border-[var(--line)] px-6 text-sm transition-colors hover:border-[var(--ink)] ${step === 0 ? 'invisible' : ''}`}
        >
          Back
        </button>
        {!ok && <span className="ml-auto text-right text-[13px] text-[var(--muted)]">{hint}</span>}
        <button
          type="button"
          disabled={!ok}
          onClick={() => (step === 4 ? setSent(true) : setStep((s) => s + 1))}
          className="min-h-12 rounded-full bg-[var(--ink)] px-7 text-sm font-medium text-[var(--cream)] transition-colors duration-300 enabled:hover:bg-[var(--accent)] disabled:cursor-not-allowed disabled:bg-[var(--line)] disabled:text-[var(--muted)]"
        >
          {step === 4 ? 'Send my request' : 'Next'}
        </button>
      </div>
      <p className="mt-6 text-center text-sm text-[var(--muted)]">
        Rather talk it through? <a href={tel} className={link}>Call {site.phone}</a> or <a href={sms} className={link}>text us</a>
      </p>
    </div>
  );
}
