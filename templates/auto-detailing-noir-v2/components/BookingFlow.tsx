'use client';

import { useEffect, useState } from 'react';
import { site } from '@/site-config';
import { ADDONS, BOOK_EVENT, PACKAGES, SIZES, money, type BookDetail } from './packages';

// Shared with Pricing + the 'unsure' option that only booking offers.
const OPTIONS: { id: string; label: string; prices: readonly number[] | null; deposit?: boolean }[] = [
  ...PACKAGES.map((p) => ({ id: p.id, label: p.name, prices: p.prices, deposit: p.deposit })),
  { id: 'unsure', label: 'Not sure — recommend one', prices: null },
];

// local date as YYYY-MM-DD (toISOString would be UTC → wrong day at night)
const today = () => new Date().toLocaleDateString('en-CA');

// Drop-off start hours (24h); each day only shows the ones inside its opening hours.
const SLOT_HOURS = [8, 9, 10, 11, 13, 14, 15, 16];
// 'Flexible' = no date/time needed; we call with the next opening.
const FLEX = 'Flexible';
const slotLabel = (h: number) => `${h % 12 || 12}:00 ${h < 12 ? 'AM' : 'PM'}`;

const DAY = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
/**
 * Opening hours for a weekday (0 = Sun) read from site.hours, e.g.
 * { days: 'Monday – Friday', time: '8:00 am – 6:00 pm' } → [8, 18].
 * 'closed' when that day says Closed; null when unparseable (show every slot).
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


// Day & time is required (John, 2026-11-30; "I'm flexible" still counts); add-ons are an optional extra after contact.
const STEPS = ['Package', 'Size', 'Day & time', 'Contact', 'Add-ons'];
const REQUIRED = 4; // progress dots show only these; Add-ons is an optional extra

type Form = {
  packageId: string;
  sizeId: string;
  addons: string[];
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
};

const EMPTY: Form = {
  packageId: 'full', sizeId: '', addons: [], date: '', time: '',
  name: '', phone: '', email: '', notes: '',
};

const tel = 'tel:' + site.phone.replace(/[^0-9+]/g, '');
const sms = 'sms:' + site.phone.replace(/[^0-9+]/g, '');

const field =
  'w-full rounded-lg border border-white/15 bg-black/40 px-3.5 py-3 text-base text-white [color-scheme:dark] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30';

/**
 * (auto-detailing-noir-v2 copy, dark-styled.) Detailing booking: package → vehicle size → day & time
 * (or "I'm flexible") → name + phone (send here) → optional add-ons. Shows the fixed price as you go and the
 * 20% coating/PPF deposit in the summary. Static export: submit shows
 * an in-page confirmation (no backend).
 */
export function BookingFlow() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Form>(EMPTY);
  const [submitted, setSubmitted] = useState(false);
  const [dateNote, setDateNote] = useState('');
  const [moreFields, setMoreFields] = useState(false); // email + notes folded (critique r5 #1)

  // Pricing card "Book" -> preselect package + size, jump to day & time.
  useEffect(() => {
    const onBook = (e: Event) => {
      const { packageId, sizeIdx } = (e as CustomEvent<BookDetail>).detail;
      setForm((f) => ({ ...f, packageId, sizeId: SIZES[sizeIdx]?.id ?? '' }));
      setSubmitted(false);
      setStep(2);
    };
    window.addEventListener(BOOK_EVENT, onBook);
    return () => window.removeEventListener(BOOK_EVENT, onBook);
  }, []);

  const set = (patch: Partial<Form>) => setForm((f) => ({ ...f, ...patch }));

  const toggleAddon = (id: string) =>
    setForm((f) => ({
      ...f,
      addons: f.addons.includes(id)
        ? f.addons.filter((a) => a !== id)
        : [...f.addons, id],
    }));

  const pkg = OPTIONS.find((p) => p.id === form.packageId);
  const sizeIdx = SIZES.findIndex((s) => s.id === form.sizeId);
  const basePrice = pkg?.prices && sizeIdx >= 0 ? pkg.prices[sizeIdx] : null;
  const addonList = ADDONS.filter((a) => form.addons.includes(a.id));
  const addonTotal = addonList.reduce((sum, a) => sum + a.price, 0);
  const total = basePrice !== null ? basePrice + addonTotal : null;
  const deposit = pkg?.deposit && total !== null ? Math.round(total * 0.2) : 0;

  const phoneOk = form.phone.replace(/\D/g, '').length >= 10; // critique r6 #3
  const canAdvance =
    step === 0
      ? !!form.packageId
      : step === 1
        ? !!form.sizeId
        : step === 2
          ? form.time === FLEX || (!!form.date && !!form.time)
          : step === 3
            ? !!form.name && phoneOk
            : true; // add-ons are optional

  // No full date + slot picked → 'next opening' (we text to agree a time).
  const submit = () => {
    if (!form.name || !phoneOk) return;
    setForm((f) => ({ ...f, time: f.date && f.time && f.time !== FLEX ? f.time : FLEX }));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        id="book"
        className="scroll-mt-24 rounded-md border border-[var(--accent)] bg-[var(--noir-card)] p-8 text-center"
        role="status"
      >
        <p className="clip-hex mx-auto grid h-14 w-16 place-items-center bg-[var(--accent)] text-2xl font-bold text-black" aria-hidden>
          ✓
        </p>
        <h3 className="font-display mt-4 text-xl text-white">
          Request received, {form.name.split(' ')[0]}!
        </h3>
        <p className="mx-auto mt-2 max-w-md text-slate-300">
          We’ll text {form.phone} within 15 minutes (during studio hours) to confirm your{' '}
          {pkg?.label ?? 'detail'}{sizeIdx >= 0 && form.packageId !== 'unsure' ? ` (${SIZES[sizeIdx].label})` : ''}
          {form.time === FLEX ? ' and offer you the next opening' : ` on ${form.date} at ${form.time}`}.
        </p>
        {addonList.length > 0 && (
          <p className="mt-2 text-sm font-semibold text-slate-300">
            Add-ons: {addonList.map((a) => a.label).join(' · ')}
          </p>
        )}
        {deposit > 0 && (
          <p className="mt-3 rounded-lg bg-amber-400/10 p-3 text-sm font-semibold text-amber-200">
            A 20% deposit (${deposit}) secures your coating or PPF slot — we’ll
            text you a secure link to pay it. Applied to your final invoice.
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      id="book"
      className="scroll-mt-24 rounded-md border border-white/15 bg-[var(--noir-card)] p-5 sm:p-8"
    >
      {/* Progress */}
      <ol
        className="flex items-center justify-between gap-1"
        aria-label="Booking progress"
      >
        {STEPS.slice(0, REQUIRED).map((label, i) => (
          <li
            key={label}
            className={`flex flex-1 flex-col items-center gap-1 text-center text-[13px] font-bold ${
              i <= step ? 'text-[var(--accent)]' : 'text-slate-300'
            }`}
            aria-current={i === step ? 'step' : undefined}
          >
            <span
              className={`clip-hex grid h-8 w-9 place-items-center text-sm ${
                i <= step
                  ? 'bg-[var(--accent)] text-black'
                  : 'bg-white/15 text-slate-200'
              }`}
            >
              {i < step ? '✓' : i + 1}
            </span>
            <span className="hidden sm:block">{label}</span>
          </li>
        ))}
      </ol>

      <p className={`mt-2 text-center text-[13px] font-semibold text-slate-300 ${step < REQUIRED ? 'sm:hidden' : ''}`}>
        {step < REQUIRED ? `Step ${step + 1} of ${REQUIRED} · ${STEPS[step]}` : `Optional · ${STEPS[step]}`}
      </p>

      {/* Running price (the contact step has the full summary) */}
      {step >= 1 && step !== 3 && total !== null && (
        <p className="mt-4 rounded-lg bg-white/[0.04] px-4 py-2.5 text-center text-sm text-slate-200">
          Your price: <strong className="text-white">{money(total)} + HST</strong>
          {deposit > 0 && <span> · 20% deposit {money(deposit)}</span>}
        </p>
      )}

      {/* Step 1: package */}
      {step === 0 && (
        <fieldset className="mt-6">
          <legend className="text-lg font-bold text-white">
            Pick your package
          </legend>
          <p className="mt-1 text-sm text-slate-300">
            Fixed prices in CAD + HST — you will see your exact price before
            you confirm.
          </p>
          <div className="mt-4 grid gap-2.5">
            {OPTIONS.map((p) => (
              <label
                key={p.id}
                className={`flex cursor-pointer flex-wrap items-center justify-between gap-x-3 gap-y-1 sm:flex-nowrap rounded-md border p-3.5 transition ${
                  form.packageId === p.id
                    ? 'border-[var(--accent)] bg-[var(--accent)]/10 ring-1 ring-[var(--accent)]'
                    : 'border-white/10 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.06]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="package"
                    value={p.id}
                    checked={form.packageId === p.id}
                    onChange={() => set({ packageId: p.id })}
                    className="accent-[var(--accent)]"
                  />
                  <span className="font-semibold text-white">
                    {p.label}
                    {p.deposit && (
                      <span className="ml-2 inline-block whitespace-nowrap rounded-full border border-white/20 px-2 py-0.5 text-xs font-semibold text-slate-200">
                        20% deposit
                      </span>
                    )}
                  </span>
                </span>
                <span className="basis-full whitespace-nowrap pl-7 text-sm font-bold text-slate-300 sm:basis-auto sm:pl-0">
                  {p.prices ? `${money(p.prices[0])} – ${money(p.prices[2])}` : 'Free estimate'}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {/* Step 2: vehicle size */}
      {step === 1 && (
        <fieldset className="mt-6">
          <legend className="text-lg font-bold text-white">
            What do you drive?
          </legend>
          <p className="mt-1 text-sm text-slate-300">
            Size sets your fixed price — no inspection needed to quote.
          </p>
          <div className="mt-4 grid gap-2.5">
            {SIZES.map((s) => (
              <label
                key={s.id}
                className={`flex cursor-pointer items-center gap-3 rounded-md border p-3.5 transition ${
                  form.sizeId === s.id
                    ? 'border-[var(--accent)] bg-[var(--accent)]/10 ring-1 ring-[var(--accent)]'
                    : 'border-white/10 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.06]'
                }`}
              >
                <input
                  type="radio"
                  name="size"
                  value={s.id}
                  checked={form.sizeId === s.id}
                  onChange={() => set({ sizeId: s.id })}
                  className="accent-[var(--accent)]"
                />
                <span>
                  <span className="block font-semibold text-white">{s.label}</span>
                  <span className="block text-sm text-slate-300">{s.hint}</span>
                </span>
                {pkg?.prices && (
                  <span className="ml-auto whitespace-nowrap text-sm font-bold text-slate-300">
                    {money(pkg.prices[SIZES.indexOf(s)])}
                  </span>
                )}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {/* Optional step 5: add-ons (fixed price) */}
      {step === 4 && (
        <fieldset className="mt-6">
          <legend className="text-lg font-bold text-white">
            Any add-ons?
          </legend>
          <p className="mt-1 text-sm text-slate-300">
            Optional — all fixed price. Skip it if you are good.
          </p>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {ADDONS.map((a) => {
              const active = form.addons.includes(a.id);
              return (
                <label
                  key={a.id}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-md border p-3.5 transition ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent)]/10 ring-1 ring-[var(--accent)]'
                      : 'border-white/10 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.06]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={active}
                      onChange={() => toggleAddon(a.id)}
                      className="accent-[var(--accent)]"
                    />
                    <span className="font-semibold text-white">
                      {a.label}
                    </span>
                  </span>
                  <span className="whitespace-nowrap text-sm font-bold text-slate-300">
                    ${a.price}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      {/* Step 3: date + time slot (or "I'm flexible") */}
      {step === 2 && (
        <fieldset className="mt-6">
          <legend className="text-lg font-bold text-white">
            Pick a day &amp; time
          </legend>
          <p className="mt-1 text-sm text-slate-300">
            Pick a slot, or tap “I’m flexible” and we’ll text you the next opening.
          </p>
          <label className="mt-4 block max-w-xs">
            <span className="mb-1 block text-sm font-semibold text-slate-300">
              Date
            </span>
            <input
              type="date"
              value={form.date}
              min={today()}
              onChange={(e) => {
                const d = e.target.value;
                if (d && slotsFor(d).length === 0) {
                  setDateNote(
                    openHours(new Date(d + 'T12:00').getDay()) === 'closed'
                      ? 'We’re closed that day — pick another one.'
                      : 'No times left that day — pick another one.',
                  );
                  return set({ date: '', time: '' });
                }
                setDateNote('');
                // keep the chosen time only if it still exists on the new day
                set({ date: d, time: slotsFor(d).map(slotLabel).includes(form.time) ? form.time : '' });
              }}
              className={field}
            />
          </label>
          {dateNote && <p className="mt-2 text-sm font-semibold text-amber-200" role="alert">{dateNote}</p>}
          <p className="mt-4 text-sm font-semibold text-slate-300">
            {pkg?.deposit ? 'Preferred drop-off time' : 'Preferred time'}
          </p>
          <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
            {slotsFor(form.date).map(slotLabel).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => set({ time: t })}
                aria-pressed={form.time === t}
                className={`rounded-lg border px-2 py-2.5 text-sm font-semibold transition ${
                  form.time === t
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-black'
                    : 'border-white/10 text-slate-200 hover:border-white/30'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => { setDateNote(''); set({ date: '', time: FLEX }); }}
            aria-pressed={form.time === FLEX}
            className={`mt-3 w-full rounded-lg border px-3 py-2.5 text-sm font-semibold transition ${
              form.time === FLEX
                ? 'border-[var(--accent)] bg-[var(--accent)] text-black'
                : 'border-white/10 text-slate-200 hover:border-white/30'
            }`}
          >
            I’m flexible — text me the next opening
          </button>
          <p className="mt-4 text-sm text-slate-300">
            Need it today?{' '}
            <a href={tel} className="font-bold text-[var(--accent)] underline underline-offset-4">
              Call {site.phone}
            </a>{' '}or{' '}
            <a href={sms} className="font-bold text-[var(--accent)] underline underline-offset-4">text us</a>
          </p>
        </fieldset>
      )}

      {/* Step 4: name + phone — send from here */}
      {step === 3 && (
        <fieldset className="mt-6">
          <legend className="text-lg font-bold text-white">
            Where do we text your confirmation?
          </legend>
          <p className="mt-1 text-sm text-slate-300">
            Last step — we text within 15 minutes during studio hours to confirm.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-slate-300">
                Name *
              </span>
              <input
                type="text"
                value={form.name}
                onChange={(e) => set({ name: e.target.value })}
                className={field}
                autoComplete="name"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-slate-300">
                Phone *
              </span>
              <input
                type="tel"
                inputMode="tel"
                value={form.phone}
                onChange={(e) => set({ phone: e.target.value })}
                className={field}
                autoComplete="tel"
              />
            </label>
            {!moreFields ? (
              <button
                type="button"
                onClick={() => setMoreFields(true)}
                className="justify-self-start py-2 text-sm font-semibold text-[var(--accent)] underline underline-offset-4 sm:col-span-2"
              >
                + Add a note or email
              </button>
            ) : (<>
            <label className="block sm:col-span-2">
              <span className="mb-1 block text-sm font-semibold text-slate-300">
                Email (optional)
              </span>
              <input
                type="email"
                value={form.email}
                onChange={(e) => set({ email: e.target.value })}
                className={field}
                autoComplete="email"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1 block text-sm font-semibold text-slate-300">
                Anything we should know?
              </span>
              <textarea
                value={form.notes}
                onChange={(e) => set({ notes: e.target.value })}
                rows={3}
                placeholder="Dog hair everywhere, water-restricted parkade…"
                className={field}
              />
            </label>
            </>)}
          </div>

          {/* Price summary */}
          <div className="mt-4 rounded-lg bg-white/[0.04] p-4 text-sm text-slate-300">
            <p className="font-bold text-white">Your price</p>
            <p className="mt-1">
              {pkg?.label ?? 'Package'}{form.packageId !== 'unsure' && sizeIdx >= 0 ? ` · ${SIZES[sizeIdx].label}` : ''}{' '}
              <strong>
                {basePrice !== null ? `$${basePrice}` : 'quoted on inspection'}
              </strong>
            </p>
            <p className="mt-1">
              Add-ons:{' '}
              {addonList.length > 0
                ? addonList.map((a) => `${a.label} $${a.price}`).join(' · ')
                : 'none'}
            </p>
            {total !== null && (
              <p className="mt-1 font-bold text-white">
                Total: ${total} + HST
              </p>
            )}
            {deposit > 0 && (
              <p className="mt-2 rounded bg-amber-400/10 p-2 font-semibold text-amber-200">
                20% deposit: ${deposit} to secure your slot — applied to your
                final invoice.
              </p>
            )}
            <p className="mt-2 text-[13px] text-slate-300">
              {form.date && form.time && form.time !== FLEX ? `${form.date} at ${form.time}` : 'Time: we’ll text you the next opening'} · nothing paid online
            </p>
            {basePrice === null && (
              <p className="mt-3">
                Not sure what you need?{' '}
                <a href={tel} className="font-bold text-[var(--accent)] underline underline-offset-4">
                  Call {site.phone}
                </a>{' '}
                and we’ll recommend one in two minutes.
              </p>
            )}
          </div>
        </fieldset>
      )}

      {/* Nav */}
      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setStep((s) => (s === 2 && form.packageId === 'unsure' ? 0 : Math.max(0, s - 1)))}
          disabled={step === 0}
          className="rounded-full border border-white/20 px-5 py-3 text-sm font-bold uppercase tracking-wide text-slate-200 transition-colors duration-200 hover:border-[var(--accent)] hover:text-white disabled:invisible"
        >
          Back
        </button>
        {!canAdvance && (
          <span className="ml-auto text-right text-[13px] text-slate-300">
            {step === 2 ? 'Pick a date and time, or “I’m flexible”' : step === 3 ? 'Add your name and a 10-digit phone' : 'Choose an option to continue'}
          </span>
        )}
        {step !== 3 && step < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={() => canAdvance && setStep((s) => (s === 0 && form.packageId === 'unsure' ? 2 : s + 1))}
            disabled={!canAdvance}
            className="rounded-full border border-[var(--accent)] bg-[var(--accent)] px-7 py-3 text-sm font-bold uppercase tracking-wide text-black transition-colors duration-200 enabled:hover:bg-[var(--noir-card)] enabled:hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            Next
          </button>
        ) : (
          <button
            type="button"
            onClick={submit}
            disabled={!canAdvance}
            className="rounded-full border border-[var(--accent)] bg-[var(--accent)] px-7 py-3 text-sm font-bold uppercase tracking-wide text-black transition-colors duration-200 enabled:hover:bg-[var(--noir-card)] enabled:hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            Send my request
          </button>
        )}
      </div>
      {step === 3 && (
        <button
          type="button"
          onClick={() => canAdvance && setStep(4)}
          disabled={!canAdvance}
          className="mt-3 w-full rounded-full border border-white/40 px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 enabled:hover:border-[var(--accent)] disabled:opacity-50"
        >
          + Add extras (pet hair, engine bay…)
        </button>
      )}
      <p className="mt-4 text-center text-sm text-slate-300">
        Rather talk it through?{' '}
        <a href={tel} className="font-bold text-[var(--accent)] underline underline-offset-4">
          Call {site.phone}
        </a>{' '}or{' '}
        <a href={sms} className="font-bold text-[var(--accent)] underline underline-offset-4">text us</a>
      </p>
    </div>
  );
}
