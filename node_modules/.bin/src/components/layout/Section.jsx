/**
 * Section — consistent vertical rhythm + max-width container
 * @param {string} id        — anchor id for nav links
 * @param {string} className — additional classes on the outer <section>
 * @param {string} innerClassName — additional classes on the inner wrapper
 * @param {boolean} radial   — adds ambient crimson radial glow at top
 */
export default function Section({
  id,
  children,
  className = '',
  innerClassName = '',
  radial = false,
}) {
  return (
    <section
      id={id}
      className={`relative w-full py-24 md:py-32 ${radial ? 'bg-radial-crimson' : ''} ${className}`}
    >
      <div className={`section-wrapper ${innerClassName}`}>
        {children}
      </div>
    </section>
  )
}
