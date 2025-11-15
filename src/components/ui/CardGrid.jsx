/**
 * Componente genérico para mostrar grids de cards
 */
import './CardGrid.css'

function CardGrid({ 
  items = [], 
  renderItem, 
  columns = 3,
  gap = 'var(--spacing-xl)',
  className = ''
}) {
  if (!items || items.length === 0) {
    return null
  }

  return (
    <div 
      className={`card-grid ${className}`}
      style={{
        '--grid-columns': columns,
        '--grid-gap': gap
      }}
    >
      {items.map((item, index) => (
        <div key={item.id || index} className="card-grid-item">
          {renderItem(item, index)}
        </div>
      ))}
    </div>
  )
}

export default CardGrid

