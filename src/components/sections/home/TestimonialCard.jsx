import './TestimonialCard.css'

function TestimonialCard({ quote, name, position, organization, avatar }) {
  return (
    <div className="testimonial-card">
      <p className="testimonial-quote">"{quote}"</p>
      <div className="testimonial-author">
        <div className="testimonial-avatar">
          {avatar ? (
            <img 
              src={avatar} 
              alt={name}
              className="testimonial-avatar-img"
              onError={(e) => {
                e.target.style.display = 'none'
                e.target.nextSibling.style.display = 'flex'
              }}
            />
          ) : null}
          <div className="avatar-placeholder" style={{ display: avatar ? 'none' : 'flex' }}></div>
        </div>
        <div className="testimonial-info">
          <p className="testimonial-name">{name}</p>
          <p className="testimonial-position">{position}</p>
          <p className="testimonial-organization">{organization}</p>
        </div>
      </div>
    </div>
  )
}

export default TestimonialCard

