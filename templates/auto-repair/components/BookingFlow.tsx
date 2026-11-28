'use client';

import { useEffect, useState } from 'react';
import { site } from '@/site-config';
import { dateNote, slotsFor, today } from '@site-core/components/slots';
import { BOOK_EVENT, SERVICES as LIST } from './services';

const OTHER = 'Something else';
const SERVICES = [
  ...LIST.map((s) => ({ id: s.id, label: s.name, price: s.price })),
  { id: 'other', label: OTHER, price: 'Free estimate' },
];
const tel = 'tel:' + site.phone.replace(/[^0-9+]/g, '');

const YEARS = Array.from({ length: 36 }, (_, i) => String(2026 - i));
const MAKES = [
  'Acura', 'Audi', 'BMW', 'Chevrolet', 'Chrysler', 'Dodge', 'Ford', 'GMC',
  'Honda', 'Hyundai', 'Infiniti', 'Jeep', 'Kia', 'Lexus', 'Mazda',
  'Mercedes-Benz', 'Nissan', 'Ram', 'Subaru', 'Tesla', 'Toyota',
  'Volkswagen', 'Volvo', 'Other',
];

const STEPS = ['Service', 'Vehicle', 'Time', 'Contact'];

type Form = {
  service: string;
  year: string;
  make: string;
  model: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
};

const EMPTY: Form = {
  service: '', year: '', make: '', model: '',
  date: '', time: '', name: '', phone: '', email: '', notes: '',
};

const field =
  'w-full rounded-lg border border-slate-300 px-3.5 py-3 text-base text-slate-900 focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30';

/**
 * Multi-step booking: service (with starting price) → year/make/model →
 * date/time slot → contact info last. Stressfree-style flow.
 * Static export: submit shows an in-page confirmation (no backend in P2).
 */
export function BookingFlow({ ctaLabel }: { ctaLabel: string }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Form>(EMPTY);
  const [submitted, setSubmitted] = useState(false);
  const [note, setNote] = useState('');

  const set = (patch: Partial<Form>) => setForm((f) => ({ ...f, ...patch }));

  // Service card "Book" -> preselect service, jump to vehicle.
  useEffect(() => {
    const onBook = (e: Event) => {
      const s = SERVICES.find((x) => x.id === (e as CustomEvent<string>).detail);
      if (!s) return;
      setForm((f) => ({ ...f, service: s.label }));
      setSubmitted(false);
      setStep(1);
    };
    window.addEventListener(BOOK_EVENT, onBook);
    return () => window.removeEventListener(BOOK_EVENT, onBook);
  }, []);

  const canAdvance =
    step === 0
      ? !!form.service
      : step === 1
        ? !!form.year && !!form.make && !!form.model
        : step === 2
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
          {form.service} on {form.date} at {form.time}. Your{' '}
          {form.year} {form.make} {form.model} is noted.
        </p>
        <p className="mt-3 text-sm font-semibold text-emerald-700">
          Online booking discount applied: −$10
        </p>
      </div>
    );
  }

  return (
    <div id="book" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-lg sm:p-8">
      {/* Progress */}
      <ol className="flex items-center justify-between gap-1" aria-label="Booking progress">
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

      {/* Step 1: service */}
      {step === 0 && (
        <fieldset className="mt-6">
          <legend className="text-lg font-bold text-slate-900">
            What does your vehicle need?
          </legend>
          <p className="mt-1 text-sm text-slate-500">
            Starting prices in CAD + HST.
          </p>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <label
                key={s.id}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3.5 transition ${
                  form.service === s.label
                    ? 'border-[var(--accent)] bg-[var(--accent)]/5 ring-1 ring-[var(--accent)]'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <span className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="service"
                    value={s.label}
                    checked={form.service === s.label}
                    onChange={() => set({ service: s.label })}
                    className="accent-[var(--accent)]"
                  />
                  <span className="font-semibold text-slate-900">{s.label}</span>
                </span>
                <span className="whitespace-nowrap text-sm font-bold text-slate-500">
                  {s.price}
                </span>
              </label>
            ))}
          </div>
          {form.service === OTHER && (
            <p className="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
              Not sure what it is?{' '}
              <a href={tel} className="font-bold text-[var(--accent)] underline underline-offset-4">
                Call {site.phone}
              </a>{' '}
              — or keep going and tell us in the notes.
            </p>
          )}
        </fieldset>
      )}

      {/* Step 2: vehicle */}
      {step === 1 && (
        <fieldset className="mt-6">
          <legend className="text-lg font-bold text-slate-900">
            Your vehicle
          </legend>
          <p className="mt-1 text-sm text-slate-500">
            Year, make and model so we can quote parts accurately.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-slate-700">
                Year
              </span>
              <select
                value={form.year}
                onChange={(e) => set({ year: e.target.value })}
                className={field}
              >
                <option value="">Select year</option>
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-slate-700">
                Make
              </span>
              <select
                value={form.make}
                onChange={(e) => set({ make: e.target.value })}
                className={field}
              >
                <option value="">Select make</option>
                {MAKES.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-slate-700">
                Model
              </span>
              <input
                type="text"
                value={form.model}
                onChange={(e) => set({ model: e.target.value })}
                placeholder="e.g. Civic"
                className={field}
              />
            </label>
          </div>
        </fieldset>
      )}

      {/* Step 3: date + time slot */}
      {step === 2 && (
        <fieldset className="mt-6">
          <legend className="text-lg font-bold text-slate-900">
            Pick a day & time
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
                const note = dateNote(site.hours, d);
                setNote(note);
                if (note) return set({ date: '', time: '' });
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
            Available times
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

      {/* Step 4: contact info LAST */}
      {step === 3 && (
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
                placeholder="Noisy brakes, warning light on…"
                className={field}
              />
            </label>
          </div>
          <p className="mt-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
            <strong>Summary:</strong> {form.service} · {form.year}{' '}
            {form.make} {form.model} · {form.date} at {form.time}
          </p>
        </fieldset>
      )}

      {/* Nav */}
      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-700 disabled:invisible"
        >
          Back
        </button>
        {!canAdvance && (
          <span className="ml-auto text-right text-xs text-slate-500">
            {step === 1 ? 'Add year, make and model' : step === 2 ? 'Pick a date and time' : step === 3 ? 'Add your name and phone' : 'Choose a service to continue'}
          </span>
        )}
        {step < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={() => canAdvance && setStep((s) => s + 1)}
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
