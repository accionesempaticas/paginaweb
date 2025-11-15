import './SectionTitle.css'

function SectionTitle({ title, subtitle, className = '' }) {
  return (
    <div className={`section-title ${className}`}>
      <h2 className="section-title-text">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  )
}

export default SectionTitle

