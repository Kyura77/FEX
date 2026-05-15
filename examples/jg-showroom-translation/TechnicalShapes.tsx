export function MeasurementLine({ className = "" }) {
  return (
    <svg viewBox="0 0 320 40" className={className} aria-hidden="true">
      <path d="M10 20 H310" stroke="currentColor" strokeWidth="2" />
      <path d="M10 8 V32 M310 8 V32" stroke="currentColor" strokeWidth="2" />
      <path d="M30 14 L10 20 L30 26 M290 14 L310 20 L290 26" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function GlassReflectionPanel({ className = "" }) {
  return (
    <svg viewBox="0 0 200 260" className={className} aria-hidden="true">
      <rect x="12" y="12" width="176" height="236" rx="18" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.22)" />
      <path d="M52 30 L20 190" stroke="rgba(255,255,255,.35)" strokeWidth="10" strokeLinecap="round" />
      <path d="M98 28 L48 238" stroke="rgba(255,255,255,.16)" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}
