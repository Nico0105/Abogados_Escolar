import Reveal from './Reveal'

const AREAS = [
  {
    titulo: 'Derecho Corporativo',
    descripcion:
      'Constitución de sociedades, contratos comerciales, gobierno corporativo y acompañamiento legal integral para tu empresa.',
  },
  {
    titulo: 'Derecho Laboral',
    descripcion:
      'Asesoramiento a empresas y trabajadores en despidos, negociaciones, acuerdos y prevención de conflictos laborales.',
  },
  {
    titulo: 'Civil & Comercial',
    descripcion:
      'Contratos, daños y perjuicios, cobro de deudas y resolución de conflictos entre particulares y empresas.',
  },
  {
    titulo: 'Sucesiones',
    descripcion:
      'Tramitación completa de sucesiones, planificación patrimonial y acompañamiento cercano en momentos difíciles.',
  },
]

/**
 * Grid de áreas de práctica: 2x2 en desktop, una columna en mobile.
 * Cada tarjeta lleva la barrita dorada distintiva y un link "Ver más".
 */
export default function Areas() {
  return (
    <section id="areas" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-dorado">
            Áreas de práctica
          </p>
          <h2 className="mt-4 font-serif text-4xl font-semibold text-marino md:text-5xl">
            En qué podemos ayudarte
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {AREAS.map(({ titulo, descripcion }, i) => (
            <Reveal key={titulo} delay={i * 100}>
              <article className="group h-full rounded-2xl bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
                <span className="block h-1 w-10 rounded-full bg-dorado" />
                <h3 className="mt-6 font-serif text-2xl font-semibold text-marino">
                  {titulo}
                </h3>
                <p className="mt-3 leading-relaxed">{descripcion}</p>
                <a
                  href="#contacto"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-dorado transition hover:gap-3"
                >
                  Ver más <span aria-hidden="true">→</span>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
