type Props = {
  phone: string;
  href: string;
  label: string;
};

/** Fixed bottom bar: phone + CTA. Required on every page, every site. */
export function StickyCallBar({ phone, href, label }: Props) {
  const tel = 'tel:' + phone.replace(/[^0-9+]/g, '');
  return (
    <div className="fixed bottom-0 inset-x-0 z-50 flex border-t border-slate-200 bg-white/95 backdrop-blur md:hidden">
      <a
        href={tel}
        className="flex-1 py-3.5 text-center text-base font-semibold text-slate-900"
      >
        📞 {phone}
      </a>
      <a
        href={href}
        className="flex-[1.3] bg-[var(--accent)] py-3.5 text-center text-base font-semibold text-white"
      >
        {label}
      </a>
    </div>
  );
}
