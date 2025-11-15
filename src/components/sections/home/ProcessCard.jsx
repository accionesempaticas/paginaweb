import ReadMore from '../../ui/ReadMore'
import './ProcessCard.css'

function ProcessCard({ number, title, description, icon, iconColor, expandedContent, className = '' }) {
  return (
    <div className={`process-card ${className}`}>
      <div className="process-card-number">{number}</div>
      <div className="process-card-icon-wrapper" style={{ '--icon-color': iconColor }}>
        <div className="process-card-icon-outer">
          <div className="process-card-icon-inner">
            {icon}
          </div>
        </div>
      </div>
      <h3 className="process-card-title">{title}</h3>
      <ReadMore 
        maxLength={80}
        expandedContent={expandedContent && (
          <div className="process-card-expanded">
            {expandedContent.subtitle && (
              <h4 className="process-card-expanded-subtitle">{expandedContent.subtitle}</h4>
            )}
            {expandedContent.details && (
              <ul className="process-card-expanded-list">
                {expandedContent.details.map((detail, index) => (
                  <li key={index}>{detail}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      >
        {description}
      </ReadMore>
    </div>
  )
}

export default ProcessCard

