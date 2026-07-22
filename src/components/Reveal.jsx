import { useEffect, useRef, useState } from 'react'

/**
 * Envuelve contenido y lo hace aparecer con un fade-in sutil
 * (opacidad + leve desplazamiento vertical) cuando entra en el
 * viewport, usando Intersection Observer. Anima una sola vez.
 *
 * Props:
 * - delay: retraso en ms para escalonar elementos de una misma sección.
 * - className: clases extra para el contenedor.
 */
export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    // Navegadores sin IntersectionObserver: mostrar directo, sin animación
    if (!('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}
