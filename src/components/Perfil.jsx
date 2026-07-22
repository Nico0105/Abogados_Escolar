import Reveal from './Reveal'

/**
 * Perfil del abogado: tarjeta horizontal con avatar placeholder
 * (silueta en un círculo), datos y botón para agendar consulta.
 */
export default function Perfil({ onSolicitarConsulta }) {
  return (
    <section id="perfil" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-dorado">
            El abogado
          </p>
          <h2 className="mt-4 font-serif text-4xl font-semibold text-marino md:text-5xl">
            Quién te representa
          </h2>
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-14 flex flex-col items-center gap-8 rounded-2xl bg-white p-10 shadow-sm md:flex-row md:gap-12">
            {/* Avatar placeholder: círculo con silueta */}
            <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-full bg-crema ring-1 ring-marino/10">
              <svg
                className="h-16 w-16 text-marino/30"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2.25c-3.9 0-7.5 2-7.5 4.9V21h15v-1.85c0-2.9-3.6-4.9-7.5-4.9Z" />
              </svg>
            </div>

            <div className="text-center md:text-left">
              <h3 className="font-serif text-3xl font-semibold text-marino">
                Rubén Escolar
              </h3>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-dorado">
                Abogado · Corporativo, Civil &amp; Comercial
              </p>
              <p className="mt-4 max-w-xl leading-relaxed">
                Más de dos décadas defendiendo los intereses de empresas y
                familias, con un enfoque directo, estratégico y humano.
              </p>
              <button
                onClick={onSolicitarConsulta}
                className="mt-6 rounded-lg bg-marino px-8 py-4 text-sm font-semibold text-white transition hover:bg-marino/90"
              >
                Agendar consulta
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
