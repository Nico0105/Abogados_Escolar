/**
 * Pie de página minimalista con la marca y el copyright.
 */
export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-marino px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-center md:flex-row">
        <p className="flex items-baseline gap-2">
          <span className="font-serif text-sm font-semibold tracking-wide text-white">
            RUBÉN ESCOLAR
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-dorado">
            · Abogado
          </span>
        </p>
        <p className="text-xs text-white/50">
          © 2026 · Buenos Aires, Argentina
        </p>
      </div>
    </footer>
  )
}
