import Reveal from './Reveal'

/**
 * Sección institucional sobre fondo crema levemente más oscuro:
 * historia del estudio a la izquierda, testimonio destacado a la derecha.
 */
export default function Estudio() {
  return (
    <section id="estudio" className="bg-[#F1EFE8] px-6 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        {/* Columna de texto */}
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-dorado">
            El estudio
          </p>
          <h2 className="mt-4 font-serif text-4xl font-semibold text-marino md:text-5xl">
            Trayectoria que respalda
          </h2>
          <p className="mt-6 leading-relaxed">
            Desde 1998 acompaño a empresas y familias en sus decisiones legales
            más importantes. Creo en el trato directo, en explicar cada paso
            sin tecnicismos y en estar disponible cuando más lo necesitás: tu
            caso lo llevo yo, no un número.
          </p>
          <a
            href="#perfil"
            className="mt-8 inline-block rounded-lg border border-marino px-8 py-4 text-sm font-semibold text-marino transition hover:bg-marino hover:text-white"
          >
            Nuestra historia
          </a>
        </Reveal>

        {/* Tarjeta de testimonio */}
        <Reveal delay={150}>
          <figure className="rounded-2xl bg-marino p-10 shadow-lg">
            <span aria-hidden="true" className="font-serif text-6xl leading-none text-dorado">
              “
            </span>
            <blockquote className="mt-2 font-serif text-2xl leading-snug text-white">
              Nos trataron como prioridad, no como un expediente más.
            </blockquote>
            <figcaption className="mt-6 text-sm text-white/70">
              <span className="font-semibold text-dorado">M. Herrera</span> ·
              empresaria
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
