'use client';

import { useState } from 'react';
import { site } from '@/site-config';
import { SERVICES } from './services';
import { Arrow, sms, tel } from './ui';

/**
 * Booking request. Static export: submit shows an in-page confirmation
 * (wire to the shop's inbox/CRM per lead). Native validation, labelled fields,
 * 48px controls, 16px text so iOS doesn't zoom.
 */
export function QuoteForm() {
  const [sent, setSent] = useState<{ name: string; service: string } | null>(null);

  const field =
    'mt-2 block min-h-12 w-full border border-[var(--line)] bg-[var(--graphite)] px-4 text-base text-[var(--bone)] placeholder:text-[var(--muted)]/70 transition-colors focus:border-[var(--accent)]';
  const label = 'mono-label text-[var(--muted)]';

  if (sent) {
    return (
      <div role="status" className="border border-[var(--accent)]/60 bg-[var(--graphite-2)] p-6 sm:p-10">
        <p className="mono-label text-[var(--accent)]">Request received</p>
        <p className="display mt-4 text-4xl sm:text-5xl">Thanks, {sent.name.split(' ')[0]}.</p>
        <p className="mt-4 max-w-md leading-relaxed text-[var(--muted)]">
          We’ll text you within the hour during shop hours ({site.hoursShort}) to confirm a time for your{' '}
          {sent.service.toLowerCase()}. Need it sooner? <a href={tel} className="text-[var(--bone)] underline underline-offset-4">Call {site.phone}</a>.
        </p>
      </div>
    );
  }

  return (
    <form
      className="grid gap-5 border border-[var(--line)] bg-[var(--graphite-2)] p-5 sm:grid-cols-2 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        setSent({ name: String(f.get('name') || ''), service: String(f.get('service') || 'visit') });
      }}
    >
      <label className="sm:col-span-2">
        <span className={label}>What does it need?</span>
        <select name="service" required defaultValue="" className={field}>
          <option value="" disabled>Choose a service</option>
          {SERVICES.map((s) => (
            <option key={s.id} value={s.name}>{s.name}</option>
          ))}
          <option value="Diagnosis">Not sure — something’s wrong</option>
        </select>
      </label>
      <label className="sm:col-span-2">
        <span className={label}>Vehicle</span>
        <input name="vehicle" required autoComplete="off" placeholder="Year, make, model — e.g. 2019 Honda Civic" className={field} />
      </label>
      <label>
        <span className={label}>Your name</span>
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label>
        <span className={label}>Mobile (we text photos here)</span>
        <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={field} />
      </label>
      <label>
        <span className={label}>When</span>
        <select name="when" className={field} defaultValue="First available">
          <option>First available</option>
          <option>This week</option>
          <option>Next week</option>
          <option>Just a quote for now</option>
        </select>
      </label>
      <label className="flex min-h-12 items-center gap-3 self-end border border-[var(--line)] px-4">
        <input name="shuttle" type="checkbox" className="h-5 w-5 accent-[var(--accent)]" />
        <span className="text-base">I’d like the courtesy shuttle</span>
      </label>
      <label className="sm:col-span-2">
        <span className={label}>What’s it doing? (optional)</span>
        <textarea name="notes" rows={3} placeholder="Noises, warning lights, when it happens…" className={`${field} py-3`} />
      </label>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="group inline-flex min-h-12 cursor-pointer items-center justify-center gap-3 bg-[var(--accent)] px-7 mono text-[13px] font-medium uppercase tracking-[0.12em] text-[var(--graphite)] transition-colors duration-200 hover:bg-[var(--bone)]"
        >
          Send request <Arrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
        <p className="text-sm text-[var(--muted)]">
          Or <a href={tel} className="text-[var(--bone)] underline underline-offset-4">call</a> / <a href={sms} className="text-[var(--bone)] underline underline-offset-4">text</a> {site.phone}
        </p>
      </div>
    </form>
  );
}
