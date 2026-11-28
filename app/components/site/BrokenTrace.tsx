/** Broken circuit between the 404 and the message. Decorative. */
export function BrokenTrace() {
  return (
    <svg className="bs-break" viewBox="0 0 360 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
      <path d="M0 12H120L132 12" opacity=".6" />
      <circle cx="136" cy="12" r="3.2" fill="currentColor" stroke="none" />
      <circle className="gap-pad" cx="224" cy="12" r="3.2" fill="currentColor" stroke="none" />
      <path d="M228 12H252L264 4H360" opacity=".6" />
    </svg>
  )
}
