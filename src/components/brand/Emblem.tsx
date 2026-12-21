type Props = { className?: string; title?: string };

/** Geometric One Valenzuela emblem: a civic "V" under a rising sun, over the Tullahan river line. */
export function Emblem({ className = "size-9", title }: Props) {
  return (
    <svg viewBox="0 0 48 48" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <defs>
        <linearGradient id="ov-emblem-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1E3A8A" />
          <stop offset="1" stopColor="#0F1D40" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="46" height="46" rx="14" fill="url(#ov-emblem-bg)" />
      <circle cx="24" cy="15.5" r="5" fill="#DC2626" />
      <path d="M11 17.5 L20.2 36 a2 2 0 0 0 3.6 0 L24 35.6 L15.8 17.5 Z" fill="#FFFFFF" />
      <path d="M37 17.5 L27.8 36 a2 2 0 0 1 -3.6 0 L24 35.6 L32.2 17.5 Z" fill="#93C5FD" />
      <path d="M9 40.5 q3.75 -2.4 7.5 0 t7.5 0 t7.5 0 t7.5 0" stroke="#2DD4BF" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display text-[1.05rem] font-extrabold tracking-tight text-slate-900 ${className}`}>
      One <span className="text-vz-blue">Valenzuela</span>
    </span>
  );
}
