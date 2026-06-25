/**
 * Badge — small status pill (e.g. "Available for work", "2024")
 */
export function Badge({ children, dot = false, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full
        text-xs font-medium tracking-wide
        bg-white/5 border border-white/10 text-ink-secondary
        ${className}`}
    >
      {dot && <span className="status-dot" />}
      {children}
    </span>
  )
}

/**
 * Tag — monospace tech pill for stacks / skills
 */
export function Tag({ children, className = '' }) {
  return (
    <span className={`tag ${className}`}>
      {children}
    </span>
  )
}

/**
 * Divider — thin horizontal rule, optional label
 */
export function Divider({ label, className = '' }) {
  if (label) {
    return (
      <div className={`flex items-center gap-4 ${className}`}>
        <div className="divider flex-1" />
        <span className="eyebrow text-ink-faint">{label}</span>
        <div className="divider flex-1" />
      </div>
    )
  }
  return <div className={`divider ${className}`} />
}

/**
 * Eyebrow — section label above headings
 */
export function Eyebrow({ children, className = '' }) {
  return (
    <p className={`eyebrow ${className}`}>{children}</p>
  )
}
