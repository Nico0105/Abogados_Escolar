import Reveal from './Reveal'

/**
 * Sección principal: kicker, título, subtítulo y llamados a la acción.
 * "Solicitar consulta" abre el modal; "Conocé al equipo" baja al perfil.
 */
export default function Hero({ onSolicitarConsulta }) {
  return (
    <section id="inicio" className="px-6 pb-24 pt-40 md:pb-32 md:pt-48">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-dorado">
            Estudio Jurídico
          </p>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="mt-5 max-w-3xl font-serif text-5xl font-semibold leading-tight text-marino md:text-7xl">
            Defendemos lo que construiste.
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed">
            Asesoramiento legal corporativo, civil y comercial con más de 20
            años de trayectoria.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button
              onClick={onSolicitarConsulta}
              className="rounded-lg bg-marino px-8 py-4 text-sm font-semibold text-white transition hover:bg-marino/90"
            >
              Solicitar consulta
            </button>
            <a
              href="#perfil"
              className="group inline-flex items-center gap-2 px-2 py-4 text-sm font-semibold text-marino transition hover:text-dorado"
            >
              Conocé al equipo
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
