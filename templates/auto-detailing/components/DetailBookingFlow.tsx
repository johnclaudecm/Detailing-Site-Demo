'use client';

import { useEffect, useState } from 'react';
import { site } from '@/site-config';
import { dateNote, slotsFor, today } from '@site-core/components/slots';
import { ADDONS as ADDON_LIST, BOOK_EVENT, PACKAGES, SIZES, money, type BookDetail } from './packages';

// Shared with PackageCards + the 'unsure' option that only booking offers.
const OPTIONS: { id: string; label: string; prices: readonly number[] | null; deposit?: boolean }[] = [
  ...PACKAGES.map((p) => ({ id: p.id, label: p.name, prices: p.prices, deposit: p.deposit })),
  { id: 'unsure', label: 'Not sure — recommend one', prices: null },
];
const ADDONS = ADDON_LIST.map((a) => ({ id: a.id, label: a.name, price: a.price }));
const tel = 'tel:' + site.phone.replace(/[^0-9+]/g, '');

const STEPS = ['Package', 'Size', 'Add-ons', 'Time', 'Contact'];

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
  packageId: '', sizeId: '', addons: [], date: '', time: '',
  name: '', phone: '', email: '', notes: '',
};

const field =
  'w-full rounded-lg border border-slate-300 px-3.5 py-3 text-base text-slate-900 focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30';

/**
 * Detailing booking: package → vehicle size → add-ons (fixed price) →
 * date/time → contact LAST. Shows the fixed price as you go and the
 * 20% coating/PPF deposit in the summary. Static export: submit shows
 * an in-page confirmation (no backend).
 */
export function DetailBookingFlow({ ctaLabel }: { ctaLabel: string }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Form>(EMPTY);
  const [submitted, setSubmitted] = useState(false);

  const [note, setNote] = useState('');

  // Price-table button -> preselect package + size, jump to add-ons.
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

  const canAdvance =
    step === 0
      ? !!form.packageId
      : step === 1
        ? !!form.sizeId || form.packageId === 'unsure'
        : step === 2
          ? true // add-ons are optional
          : step === 3
            ? !!form.date && !!form.time
            : !!form.name && !!form.phone;

  if (submitted) {
    return (
      <div
        id="book"
        className="scroll-mt-24 rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center"
        role="status"
      >
        <p className="text-4xl" aria-hidden>
          ✅
        </p>
        <h3 className="mt-3 text-2xl font-bold text-slate-900">
          Request received, {form.name.split(' ')[0]}!
        </h3>
        <p className="mx-auto mt-2 max-w-md text-slate-600">
          We will call {form.phone} shortly to confirm your{' '}
          {pkg?.label ?? 'detail'}{sizeIdx >= 0 && form.packageId !== 'unsure' ? ` (${SIZES[sizeIdx].label})` : ''} on {form.date}{' '}
          at {form.time}.
        </p>
        {addonList.length > 0 && (
          <p className="mt-2 text-sm font-semibold text-slate-700">
            Add-ons: {addonList.map((a) => a.label).join(' · ')}
          </p>
        )}
        {deposit > 0 && (
          <p className="mt-3 rounded-lg bg-amber-100 p-3 text-sm font-semibold text-amber-900">
            A 20% deposit (${deposit}) secures your coating or PPF slot — we
            will take it when we call. Applied to your final invoice.
          </p>
        )}
        <p className="mt-3 text-sm font-semibold text-emerald-700">
          No payment today — your price is fixed in CAD + HST.
        </p>
      </div>
    );
  }

  return (
    <div
      id="book"
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-lg sm:p-8"
    >
      {/* Progress */}
      <ol
        className="flex items-center justify-between gap-1"
        aria-label="Booking progress"
      >
        {STEPS.map((label, i) => (
          <li
            key={label}
            className={`flex flex-1 flex-col items-center gap-1 text-center text-[11px] font-bold sm:text-xs ${
              i <= step ? 'text-[var(--accent)]' : 'text-slate-400'
            }`}
            aria-current={i === step ? 'step' : undefined}
          >
            <span
              className={`grid h-8 w-8 place-items-center rounded-full text-sm ${
                i <= step
                  ? 'bg-[var(--accent)] text-white'
                  : 'bg-slate-100 text-slate-400'
              }`}
            >
              {i < step ? '✓' : i + 1}
            </span>
            <span className="hidden sm:block">{label}</span>
          </li>
        ))}
      </ol>

      <p className="mt-2 text-center text-xs font-semibold text-slate-500 sm:hidden">
        Step {step + 1} of {STEPS.length} · {STEPS[step]}
      </p>

      {/* Running price from step 2 on (step 5 has the full summary) */}
      {step >= 1 && step <= 3 && total !== null && (
        <p className="mt-4 rounded-lg bg-[var(--accent)]/5 px-4 py-2.5 text-center text-sm text-slate-700" aria-live="polite">
          {pkg?.label} · {SIZES[sizeIdx]?.label}: <strong className="text-slate-900">{money(total)} + HST</strong>
          {deposit > 0 && <span className="text-slate-500"> · {money(deposit)} deposit</span>}
        </p>
      )}

      {/* Step 1: package */}
      {step === 0 && (
        <fieldset className="mt-6">
          <legend className="text-lg font-bold text-slate-900">
            Pick your package
          </legend>
          <p className="mt-1 text-sm text-slate-500">
            Fixed prices in CAD + HST — you will see your exact price before
            you confirm.
          </p>
          <div className="mt-4 grid gap-2.5">
            {OPTIONS.map((p) => (
              <label
                key={p.id}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3.5 transition ${
                  form.packageId === p.id
                    ? 'border-[var(--accent)] bg-[var(--accent)]/5 ring-1 ring-[var(--accent)]'
                    : 'border-slate-200 hover:border-slate-300'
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
                  <span className="font-semibold text-slate-900">
                    {p.label}
                    {p.deposit && (
                      <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold uppercase text-amber-800">
                        20% deposit
                      </span>
                    )}
                  </span>
                </span>
                <span className="whitespace-nowrap text-sm font-bold text-slate-500">
                  {p.prices ? `from ${money(p.prices[0])}` : 'Free advice'}
                </span>
              </label>
            ))}
          </div>
          {form.packageId === 'unsure' && (
            <p className="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
              Fastest:{' '}
              <a href={tel} className="font-bold text-[var(--accent)] underline underline-offset-4">
                call {site.phone}
              </a>{' '}
              and we’ll recommend one in two minutes — or keep going and we’ll
              suggest one when we confirm.
            </p>
          )}
        </fieldset>
      )}

      {/* Step 2: vehicle size */}
      {step === 1 && (
        <fieldset className="mt-6">
          <legend className="text-lg font-bold text-slate-900">
            What do you drive?
          </legend>
          <p className="mt-1 text-sm text-slate-500">
            Size sets your fixed price — no inspection needed to quote.
          </p>
          <div className="mt-4 grid gap-2.5">
            {SIZES.map((s) => (
              <label
                key={s.id}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 transition ${
                  form.sizeId === s.id
                    ? 'border-[var(--accent)] bg-[var(--accent)]/5 ring-1 ring-[var(--accent)]'
                    : 'border-slate-200 hover:border-slate-300'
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
                <span className="font-semibold text-slate-900">{s.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {/* Step 3: add-ons (optional, fixed price) */}
      {step === 2 && (
        <fieldset className="mt-6">
          <legend className="text-lg font-bold text-slate-900">
            Any add-ons?
          </legend>
          <p className="mt-1 text-sm text-slate-500">
            Optional — all fixed price. Skip it if you are good.
          </p>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {ADDONS.map((a) => {
              const active = form.addons.includes(a.id);
              return (
                <label
                  key={a.id}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3.5 transition ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent)]/5 ring-1 ring-[var(--accent)]'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={active}
                      onChange={() => toggleAddon(a.id)}
                      className="accent-[var(--accent)]"
                    />
                    <span className="font-semibold text-slate-900">
                      {a.label}
                    </span>
                  </span>
                  <span className="whitespace-nowrap text-sm font-bold text-slate-500">
                    ${a.price}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      {/* Step 4: date + time slot */}
      {step === 3 && (
        <fieldset className="mt-6">
          <legend className="text-lg font-bold text-slate-900">
            Pick a day &amp; time
          </legend>
          <p className="mt-1 text-sm text-slate-500">
            We confirm every booking by phone within 15 minutes during shop
            hours.
          </p>
          <label className="mt-4 block max-w-xs">
            <span className="mb-1 block text-sm font-semibold text-slate-700">
              Date
            </span>
            <input
              type="date"
              value={form.date}
              min={today()}
              onChange={(e) => {
                const d = e.target.value;
                const n = dateNote(site.hours, d);
                setNote(n);
                if (n) return set({ date: '', time: '' });
                // keep the chosen time only if it still exists on the new day
                set({ date: d, time: slotsFor(site.hours, d).includes(form.time) ? form.time : '' });
              }}
              className={field}
            />
          </label>
          {note && (
            <p className="mt-2 text-sm font-semibold text-amber-700" role="alert">
              {note}
            </p>
          )}
          <p className="mt-4 text-sm font-semibold text-slate-700">
            {pkg?.deposit ? 'Preferred drop-off time' : 'Preferred time'}
          </p>
          <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
            {slotsFor(site.hours, form.date).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => set({ time: t })}
                className={`rounded-lg border px-2 py-2.5 text-sm font-semibold transition ${
                  form.time === t
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                    : 'border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-slate-600">
            Need it today?{' '}
            <a href={tel} className="font-bold text-[var(--accent)] underline underline-offset-4">
              Call {site.phone}
            </a>
          </p>
        </fieldset>
      )}

      {/* Step 5: contact info LAST */}
      {step === 4 && (
        <fieldset className="mt-6">
          <legend className="text-lg font-bold text-slate-900">
            How do we reach you?
          </legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-slate-700">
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
              <span className="mb-1 block text-sm font-semibold text-slate-700">
                Phone *
              </span>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => set({ phone: e.target.value })}
                className={field}
                autoComplete="tel"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1 block text-sm font-semibold text-slate-700">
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
              <span className="mb-1 block text-sm font-semibold text-slate-700">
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
          </div>

          {/* Price summary */}
          <div className="mt-4 rounded-lg bg-slate-50 p-4 text-sm text-slate-700">
            <p className="font-bold text-slate-900">Your price</p>
            <p className="mt-1">
              {pkg?.label ?? 'Package'}{form.packageId !== 'unsure' && sizeIdx >= 0 ? ` · ${SIZES[sizeIdx].label}` : ''}{' '}
              <strong>
                {basePrice !== null ? money(basePrice) : 'we’ll recommend one'}
              </strong>
            </p>
            <p className="mt-1">
              Add-ons:{' '}
              {addonList.length > 0
                ? addonList.map((a) => `${a.label} $${a.price}`).join(' · ')
                : 'none'}
            </p>
            {total !== null && (
              <p className="mt-1 font-bold text-slate-900">
                Total: {money(total)} + HST
              </p>
            )}
            {deposit > 0 && (
              <p className="mt-2 rounded bg-amber-100 p-2 font-semibold text-amber-900">
                20% deposit: ${deposit} to secure your slot — applied to your
                final invoice.
              </p>
            )}
            <p className="mt-2 text-xs text-slate-500">
              {form.date} at {form.time || '—'} · no payment today
            </p>
          </div>
        </fieldset>
      )}

      {/* Nav */}
      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setStep((s) => (s === 2 && form.packageId === 'unsure' ? 0 : Math.max(0, s - 1)))}
          disabled={step === 0}
          className="rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-700 disabled:invisible"
        >
          Back
        </button>
        {!canAdvance && (
          <span className="ml-auto text-right text-xs text-slate-500">
            {step === 3 ? 'Pick a date and time' : step === 4 ? 'Add your name and phone' : 'Choose an option to continue'}
          </span>
        )}
        {step < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={() => canAdvance && setStep((s) => (s === 0 && form.packageId === 'unsure' ? 2 : s + 1))}
            disabled={!canAdvance}
            className="rounded-lg bg-[var(--accent)] px-7 py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        ) : (
          <button
            type="button"
            onClick={() => canAdvance && setSubmitted(true)}
            disabled={!canAdvance}
            className="rounded-lg bg-emerald-600 px-7 py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            {ctaLabel}
          </button>
        )}
      </div>
    </div>
  );
}
