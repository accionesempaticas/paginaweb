import { useState, useMemo } from 'react';
import ReadMore from '../../ui/ReadMore';
import './SuccessCaseCard.css';

// Helper para obtener placeholder de caso
const getPlaceholderCase = () => {
  return `data:image/svg+xml,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="caseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#87CEEB;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#98D8C8;stop-opacity:1" />
        </linearGradient>
        <linearGradient id="caseGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color:#90EE90;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#98D8C8;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#caseGrad)"/>
      <rect width="400" height="180" y="120" fill="url(#caseGrad2)"/>
      <circle cx="200" cy="150" r="40" fill="white" opacity="0.4"/>
    </svg>
  `)}`
}

// Helper para obtener URL de imagen
const getImageUrl = (path) => {
  if (!path) return null
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('/')) {
    return path
  }
  const IMAGE_BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL || ''
  if (IMAGE_BASE_URL) {
    const base = IMAGE_BASE_URL.endsWith('/') ? IMAGE_BASE_URL.slice(0, -1) : IMAGE_BASE_URL
    const cleanPath = path.startsWith('/') ? path : `/${path}`
    return `${base}${cleanPath}`
  }
  return path.startsWith('/') ? path : `/${path}`
}

function SuccessCaseCard({ category, description, image, expandedContent }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const imageUrl = useMemo(() => 
    image ? getImageUrl(image) : getPlaceholderCase(),
    [image]
  );

  const handleImageLoad = () => setImageLoaded(true);
  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  return (
    <article className="success-case-card">
      {/* Imagen destacada */}
      {imageUrl && (
        <img 
          src={imageUrl} 
          alt={category}
          className="success-case-card-image"
          onLoad={handleImageLoad}
          onError={handleImageError}
          style={{ display: imageLoaded ? 'block' : 'none' }}
        />
      )}
      
      {/* Header con categoría */}
      <div className="card-header">
        <div className="category-tag">
          <span className="tag-icon">+</span>
          {category}
        </div>
        <div className="verified-tag">
          <span className="verified-dot"></span>
          Verificado
        </div>
      </div>

      {/* Contenido principal */}
      <div className="card-content">
        <h3 className="case-title">{expandedContent?.title || 'Caso de Éxito'}</h3>
        
        <div className="description-section">
          <ReadMore
            maxLength={120}
            expandedContent={expandedContent && (
              <div className="expanded-content">
                {expandedContent.details && (
                  <div className="details-list">
                    {expandedContent.details.map((detail, index) => (
                      <div key={index} className="detail-item">
                        <span className="bullet">•</span>
                        {detail}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          >
            <p className="case-description">{description}</p>
          </ReadMore>
        </div>

        {/* Métricas en una sola fila */}
        {expandedContent?.metrics && (
          <div className="metrics-row">
            {Object.entries(expandedContent.metrics).map(([key, value]) => (
              <div key={key} className="metric-pill">
                <span className="metric-value">{value}</span>
                <span className="metric-label">{key}</span>
              </div>
            ))}
          </div>
        )}
      </div>

     
    </article>
  )
}

export default SuccessCaseCard;