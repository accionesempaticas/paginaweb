/**
 * Componente de tarjeta reutilizable
 * Base para todas las tarjetas de la aplicación
 */
import './Card.css'

function Card({
  children,
  variant = 'default', // 'default', 'bordered', 'elevated', 'glass'
  hoverable = false,
  className = '',
  onClick,
  ...props
}) {
  return (
    <div
      className={`app-card app-card--${variant} ${hoverable ? 'app-card--hoverable' : ''} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card

