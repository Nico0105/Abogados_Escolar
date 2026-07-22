import Reveal from './Reveal'

/**
 * Llamado a la acción final sobre fondo azul marino,
 * con botón dorado que abre el modal de consulta.
 */
export default function CTA({ onSolicitarConsulta }) {
  return (
    <section id="contacto" className="bg-marino px-6 py-24 md:py-32">
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 className="font-serif text-4xl font-semibold text-white md:text-5xl">
          ¿Necesitás asesoramiento legal?
        </h2>
        <p className="mt-5 text-lg text-white/70">
          Agendá una primera consulta. Sin costo, sin compromiso.
        </p>
        <button
          onClick={onSolicitarConsulta}
          className="mt-10 rounded-lg bg-dorado px-10 py-4 text-sm font-semibold text-white transition hover:bg-dorado/90"
        >
          Solicitar consulta
        </button>
      </Reveal>
    </section>
  )
}
