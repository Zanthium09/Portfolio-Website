export default function Footer() {
  return (
    <footer className="relative px-6 lg:px-12 py-10 border-t border-border">
      <div className="divider-glow mb-10" />
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="font-mono text-sm text-muted">
          Rushabh Patwatkar © 2025 — Designed &amp; built from scratch
        </div>
        <div className="flex items-center gap-2 font-mono text-xs text-muted">
          <span className="pulse-dot" />
          <span>online · open to opportunities</span>
        </div>
      </div>
    </footer>
  )
}
