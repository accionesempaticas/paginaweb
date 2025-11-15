/**
 * Componente para gestionar contenido dinámico
 */
import { useState } from 'react'
import './ContentManager.css'

function ContentManager({
  title,
  subtitle,
  items = [],
  renderCard,
  itemsPerPage = 4,
  showLoadMore = true,
  className = ''
}) {
  const [visibleItems, setVisibleItems] = useState(itemsPerPage)
  const [showAll, setShowAll] = useState(false)

  const displayedItems = showAll ? items : items.slice(0, visibleItems)
  const hasMore = items.length > visibleItems && !showAll

  const handleLoadMore = () => {
    if (hasMore) {
      setVisibleItems(prev => Math.min(prev + itemsPerPage, items.length))
      if (visibleItems + itemsPerPage >= items.length) {
        setShowAll(true)
      }
    } else {
      setShowAll(true)
    }
  }

  const handleShowLess = () => {
    setShowAll(false)
    setVisibleItems(itemsPerPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!items || items.length === 0) {
    return null
  }

  return (
    <section className={`content-manager ${className}`}>
      {(title || subtitle) && (
        <div className="content-manager-header">
          {title && <h2 className="content-manager-title">{title}</h2>}
          {subtitle && <p className="content-manager-subtitle">{subtitle}</p>}
        </div>
      )}

      <div className="content-manager-grid">
        {displayedItems.map((item, index) => (
          <div key={item.id || index} className="content-manager-item">
            {renderCard(item, index)}
          </div>
        ))}
      </div>

      {showLoadMore && items.length > itemsPerPage && (
        <div className="content-manager-actions">
          {hasMore ? (
            <button 
              className="content-manager-button"
              onClick={handleLoadMore}
            >
              Ver más ({items.length - visibleItems} más)
            </button>
          ) : (
            <button 
              className="content-manager-button"
              onClick={handleShowLess}
            >
              Ver menos
            </button>
          )}
        </div>
      )}
    </section>
  )
}

export default ContentManager

