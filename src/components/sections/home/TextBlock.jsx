import './TextBlock.css'

function TextBlock({ title, paragraphs, className = '' }) {
  return (
    <section className={`text-block ${className}`}>
      {title && (
        <h2 className="text-block-title">{title}</h2>
      )}
      <div className="text-block-content">
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="text-block-paragraph">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  )
}

export default TextBlock

