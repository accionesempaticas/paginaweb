import { useState } from 'react'
import './ReadMore.css'

function ReadMore({ 
  children, 
  expandedContent, 
  maxLength = 150,
  readMoreText = "Leer más",
  readLessText = "Leer menos",
  className = ''
}) {
  const [isExpanded, setIsExpanded] = useState(false)
  
  const needsTruncation = typeof children === 'string' && children.length > maxLength
  const displayText = isExpanded || !needsTruncation 
    ? children 
    : `${children.substring(0, maxLength)}...`

  return (
    <div className={`read-more-container ${className}`}>
      <div className="read-more-content">
        {typeof children === 'string' ? (
          <p className="read-more-text">{displayText}</p>
        ) : (
          children
        )}
        
        {expandedContent && (
          <div className={`read-more-expanded ${isExpanded ? 'expanded' : ''}`}>
            {expandedContent}
          </div>
        )}
      </div>
      
      {(needsTruncation || expandedContent) && (
        <button
          className="read-more-button"
          onClick={() => setIsExpanded(!isExpanded)}
          aria-expanded={isExpanded}
        >
          <span>{isExpanded ? readLessText : readMoreText}</span>
          <svg 
            className={`read-more-icon ${isExpanded ? 'expanded' : ''}`}
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              d="M6 9L12 15L18 9" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}
    </div>
  )
}

export default ReadMore

