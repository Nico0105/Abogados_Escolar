import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Areas from './components/Areas'
import Estudio from './components/Estudio'
import Perfil from './components/Perfil'
import CTA from './components/CTA'
import Footer from './components/Footer'
import ConsultaModal from './components/ConsultaModal'

/**
 * Landing page del estudio jurídico Rubén Escolar.
 * El estado del modal de consulta vive acá y se comparte con
 * todas las secciones que tienen botón "Solicitar consulta".
 */
export default function App() {
  const [modalAbierto, setModalAbierto] = useState(false)

  const abrirModal = () => setModalAbierto(true)
  const cerrarModal = () => setModalAbierto(false)

  return (
    <>
      <Navbar />
      <main>
        <Hero onSolicitarConsulta={abrirModal} />
        <Stats />
        <Areas />
        <Estudio />
        <Perfil onSolicitarConsulta={abrirModal} />
        <CTA onSolicitarConsulta={abrirModal} />
      </main>
      <Footer />
      <ConsultaModal open={modalAbierto} onClose={cerrarModal} />
    </>
  )
}
