const SAFETY_ICONS: Record<string, React.ReactNode> = {
  usb: (
    <>
      <rect x="28" y="8" width="14" height="16" rx="4" className="ca-fill-surface" />
      <path d="M 32.5 13 V 18 M 37.5 13 V 18" strokeWidth="2" />
      <circle cx="35" cy="21" r="1" fill="currentColor" stroke="none" />
      <path d="M 41.5 9.5 L 28.5 22.5" className="ca-stroke-red" strokeWidth="2.6" />
      <path d="M 10 29.75 C 4 29.75 4 39 11 39 C 15 39 17 37 21 37" />
      <circle cx="22" cy="36.8" r="1.6" fill="currentColor" stroke="none" />
      <rect x="10" y="25" width="15" height="9.5" rx="4" className="ca-fill-surface" />
      <path d="M 25 28 H 28 M 25 31.5 H 28" strokeWidth="1.9" />
    </>
  ),
  unplug: (
    <>
      <path d="M 7 25 H 4" />
      <rect x="7" y="19" width="13" height="12" rx="3.5" className="ca-fill-surface" />
      <path d="M 20 22.5 H 24 M 20 27.5 H 24" />
      <path d="M 41 25 H 44" />
      <rect x="28" y="19" width="13" height="12" rx="3.5" className="ca-fill-surface" />
      <path d="M 26 22.5 H 28 M 26 27.5 H 28" />
      <path d="M 25.5 10 L 22.8 14.5 H 25.4 L 22.6 19.5" className="ca-stroke-red" strokeWidth="2.3" />
      <circle cx="23.6" cy="34" r="1.2" className="ca-fill-yellow" stroke="none" />
      <circle cx="26.4" cy="37" r="1" className="ca-fill-yellow" stroke="none" />
    </>
  ),
  resistor: (
    <>
      <path d="M 31 22 A 6.5 6.5 0 0 1 44 22 V 27 H 31 Z" className="ca-fill-red" />
      <path d="M 34 19.5 Q 36 17 39 17" className="ca-stroke-white" strokeOpacity="0.7" />
      <path d="M 34 27 V 39 M 41 27 V 39" />
      <rect x="10" y="28" width="18" height="10" rx="4" className="ca-fill-surface" />
      <path d="M 14 28.5 V 37.5 M 17 28.5 V 37.5" className="ca-stroke-red" strokeWidth="2.2" />
      <path d="M 20 28.5 V 37.5" className="ca-stroke-brown" strokeWidth="2.2" />
      <path d="M 6 33 H 10 M 28 33 H 34" />
      <circle cx="6" cy="33" r="1.5" fill="currentColor" stroke="none" />
    </>
  ),
  servo: (
    <>
      <rect x="8" y="13" width="17" height="21" rx="4.5" className="ca-fill-surface" />
      <rect x="5" y="19" width="3.5" height="6" rx="1.5" className="ca-fill-soft" stroke="none" />
      <rect x="24.5" y="19" width="3.5" height="6" rx="1.5" className="ca-fill-soft" stroke="none" />
      <circle cx="16.5" cy="15" r="4.5" className="ca-fill-soft" />
      <path d="M 16.5 15 L 25 9" />
      <circle cx="25.8" cy="8.6" r="2" fill="currentColor" stroke="none" />
      <circle cx="34.5" cy="31" r="7.5" className="ca-fill-surface" />
      <circle cx="34.5" cy="31" r="2.6" className="ca-fill-accent" stroke="none" />
      <path d="M 43.6 27 Q 45.6 31 43.6 35" className="ca-stroke-accent" />
      <path d="M 28 39.5 Q 34.5 42.5 41 39.5" className="ca-stroke-accent" strokeWidth="1.8" />
    </>
  ),
}

export function SafetyIcon({ name, className = '' }: { name: string; className?: string }) {
  const body = SAFETY_ICONS[name]
  if (!body) return null
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" className={`block shrink-0 ${className}`}>
      <rect x="4" y="4" width="40" height="40" rx="13" className="ca-fill-soft" fillOpacity="0.28" stroke="none" />
      <g strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="currentColor" strokeWidth="2">
        {body}
      </g>
    </svg>
  )
}
