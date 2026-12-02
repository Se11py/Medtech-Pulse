/** A capped specimen tube whose fill line is a pulse trace. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden fill="none">
      <rect x="9" y="2.5" width="14" height="6" rx="1.6" fill="#9fb0ff" />
      <path d="M10.5 8.5h11v16.2a5.5 5.5 0 0 1-11 0V8.5Z" stroke="#e3e8f8" strokeWidth="1.6" />
      <path
        d="M10.5 18.5h2.6l1.4-3.4 2.2 6.4 1.6-4.2 1 1.2h2.2"
        stroke="#ff8a73"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
