import SectionTitle from '../home/SectionTitle'
import './NovedadesSection.css'

function NovedadesSection() {
  return (
    <section id="novedades" className="novedades-section">
      <div className="novedades-container">
        <SectionTitle
          title="NOVEDADES"
          subtitle="Últimas noticias y actualizaciones"
        />
        {/* Contenido a agregar aquí */}
      </div>
    </section>
  )
}

export default NovedadesSection

