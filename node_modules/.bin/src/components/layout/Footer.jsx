export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-10 border-t border-white/[0.06] py-8">
      <div className="section-wrapper flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-ink-muted font-mono">
          © {year} Praveena Prem. All rights reserved.
        </p>
        <div className="flex items-center gap-5">
          <a
            href="https://www.linkedin.com/in/praveena-prem-li"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-ink-muted hover:text-ink-primary transition-colors duration-200"
          >
            LinkedIn
          </a>
          <a
            href="mailto:praveena.prem.work@gmail.com"
            className="text-xs text-ink-muted hover:text-ink-primary transition-colors duration-200"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
