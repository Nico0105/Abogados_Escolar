import { useState } from 'react'

const LINKS = [
  { label: 'Áreas', href: '#areas' },
  { label: 'Estudio', href: '#estudio' },
  { label: 'Contacto', href: '#contacto' },
]

/**
 * Barra de navegación fija con scroll suave a cada sección
 * (via CSS scroll-behavior) y menú hamburguesa en mobile.
 */
export default function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-marino/10 bg-crema/90 backdrop-blur">
      <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <a href="#inicio" className="flex items-baseline gap-2">
          <span className="font-serif text-lg font-semibold tracking-wide text-marino">
            RUBÉN ESCOLAR
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-dorado">
            Abogado
          </span>
        </a>

        {/* Links de escritorio */}
        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="text-sm font-medium text-grisTexto transition hover:text-marino"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Botón hamburguesa (solo mobile) */}
        <button
          onClick={() => setMenuAbierto((v) => !v)}
          aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuAbierto}
          className="p-2 text-marino md:hidden"
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {menuAbierto ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {/* Menú desplegable mobile */}
      {menuAbierto && (
        <ul className="space-y-1 border-t border-marino/10 bg-crema px-6 pb-6 pt-3 md:hidden">
          {LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => setMenuAbierto(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-grisTexto transition hover:bg-white hover:text-marino"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
