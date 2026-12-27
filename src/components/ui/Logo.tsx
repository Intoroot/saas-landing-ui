/** Two sails. Replace the paths with your own mark. */
export function Logo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
      <path d="M11 2.500V20H2.500C7.200 16 10.200 10 11 2.500Z" fill="currentColor" />
      <path d="M13.500 7.500C14 13 16.700 17.200 21.500 20h-8Z" fill="var(--accent-text)" />
    </svg>
  )
}
