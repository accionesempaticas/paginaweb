import ReadMore from '../../ui/ReadMore'
import './ValueCard.css'

function ValueCard({ icon, title, description, expandedDescription }) {
  return (
    <div className="value-card">
      <div className="value-card-icon">
        {icon}
      </div>
      <h3 className="value-card-title">{title}</h3>
      <div className="value-card-description-wrapper">
        <ReadMore 
          maxLength={120}
          expandedContent={expandedDescription && (
            <div className="value-card-expanded">
            </div>
          )}
        >
          {description}
        </ReadMore>
      </div>
    </div>
  )
}

export default ValueCard

