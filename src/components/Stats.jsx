import Reveal from './Reveal'

const STATS = [
  { numero: '+28', label: 'años de trayectoria' },
  { numero: '+800', label: 'casos resueltos' },
  { numero: '4', label: 'áreas de práctica' },
  { numero: '98%', label: 'clientes que vuelven' },
]

/**
 * Franja de métricas sobre fondo azul marino, con los números
 * destacados en dorado y tipografía serif.
 */
export default function Stats() {
  return (
    <section className="bg-marino px-6 py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 md:grid-cols-4">
        {STATS.map(({ numero, label }, i) => (
          <Reveal key={label} delay={i * 100} className="text-center">
            <p className="font-serif text-4xl font-semibold text-dorado md:text-5xl">
              {numero}
            </p>
            <p className="mt-2 text-sm text-white/70">{label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
