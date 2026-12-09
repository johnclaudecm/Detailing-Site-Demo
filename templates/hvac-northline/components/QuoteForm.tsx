'use client';

import { useState } from 'react';
import { site } from '@/site-config';
import { SERVICES } from './services';
import { Arrow, tel } from './ui';

/**
 * Visit request. Static export: submit shows an in-page confirmation
 * (wire to the shop's inbox/CRM per lead). Native validation, labelled fields,
 * 48px controls, 16px text so iOS doesn't zoom.
 */
export function QuoteForm() {
  const [sent, setSent] = useState<string | null>(null);

  const field =
    'mt-2 block min-h-12 w-full rounded-xl border border-[var(--line)] bg-white px-4 text-base text-[var(--ink)] placeholder:text-[var(--muted)]/70 transition-colors focus:border-[var(--cobalt)]';
  const label = 'text-sm font-medium text-[var(--ink)]';

  if (sent) {
    return (
      <div role="status" className="rounded-3xl border border-[var(--cobalt)]/30 bg-white p-6 sm:p-10">
        <p className="mono-label text-[var(--cobalt)]">Request received</p>
        <p className="display mt-4 text-4xl sm:text-5xl">Thanks, {sent}.</p>
        <p className="mt-4 max-w-md leading-relaxed text-[var(--muted)]">
          We’ll call or text within 30 minutes during office hours ({site.hoursShort}) with an arrival window. No heat or no cooling right now?{' '}
          <a href={tel} className="font-semibold text-[var(--ink)] underline underline-offset-4">Call {site.phone}</a>.
        </p>
      </div>
    );
  }

  return (
    <form
      className="grid gap-5 rounded-3xl border border-[var(--line)] bg-white/70 p-5 sm:grid-cols-2 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(String(new FormData(e.currentTarget).get('name') || '').split(' ')[0] || 'neighbor');
      }}
    >
      <label className="sm:col-span-2">
        <span className={label}>What do you need?</span>
        <select name="service" required defaultValue="" className={field}>
          <option value="" disabled>Choose a service</option>
          {SERVICES.map((s) => (
            <option key={s.id} value={s.name}>{s.name}</option>
          ))}
          <option value="Not sure">Not sure — something’s not right</option>
        </select>
      </label>
      <label>
        <span className={label}>Your name</span>
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label>
        <span className={label}>Mobile</span>
        <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={field} />
      </label>
      <label>
        <span className={label}>ZIP code</span>
        <input name="zip" required inputMode="numeric" autoComplete="postal-code" maxLength={5} pattern="\d{5}" className={field} />
      </label>
      <label>
        <span className={label}>When</span>
        <select name="when" className={field} defaultValue="As soon as possible">
          <option>As soon as possible</option>
          <option>This week</option>
          <option>Just a price for now</option>
        </select>
      </label>
      <label className="sm:col-span-2">
        <span className={label}>What’s it doing? (optional)</span>
        <textarea name="notes" rows={3} placeholder="No heat upstairs, clicking noise, AC blowing warm…" className={`${field} py-3`} />
      </label>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="group inline-flex min-h-[3.25rem] cursor-pointer items-center justify-center gap-3 rounded-full bg-[var(--accent)] py-1.5 pl-6 pr-1.5 font-semibold text-[var(--ink)] transition-colors duration-200 hover:bg-[var(--ink)] hover:text-[var(--cream)]"
        >
          Send request
          <span className="grid h-10 w-10 place-items-center rounded-full bg-black/10"><Arrow /></span>
        </button>
        <p className="text-sm text-[var(--muted)]">
          Emergency? <a href={tel} className="font-semibold text-[var(--ink)] underline underline-offset-4">Call {site.phone}</a>, 24/7
        </p>
      </div>
    </form>
  );
}
