import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import TestimonialCard from './TestimonialCard'
import './TestimonialsCarousel.css'

// Helper para obtener placeholder de avatar
const getPlaceholderAvatar = () => {
  return `data:image/svg+xml,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
      <defs>
        <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#00CED1;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#20B2AA;stop-opacity:1" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="100" fill="url(#avatarGrad)"/>
      <circle cx="100" cy="80" r="30" fill="white" opacity="0.3"/>
      <path d="M 50 140 Q 50 120 70 120 L 130 120 Q 150 120 150 140 L 150 160 L 50 160 Z" fill="white" opacity="0.3"/>
    </svg>
  `)}`
}

// Helper para obtener URL de imagen (si viene del repositorio)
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

function TestimonialsCarousel({ testimonials = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying || testimonials.length === 0) return
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 4000)
 
    return () => clearInterval(interval)
  }, [isAutoPlaying, testimonials.length])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlaying(false)
  }

  if (testimonials.length === 0) return null

  // Mostrar hasta 4 testimonios visibles
  const visibleTestimonials = []
  for (let i = 0; i < 4; i++) {
    const index = (currentIndex + i) % testimonials.length
    visibleTestimonials.push(testimonials[index])
  }

  return (
    <motion.section 
      id="testimonios" 
      className="testimonials-section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ threshold: 0.9, once: false }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="testimonials-container">
        <h2 className="testimonials-title">TESTIMONIOS</h2>
        
        <div className="testimonials-carousel-wrapper">
          <button 
            className="carousel-arrow carousel-arrow-left"
            onClick={prevTestimonial}
            aria-label="Testimonio anterior"
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          <div className="testimonials-carousel">
            {visibleTestimonials.map((testimonial, index) => {
              const avatarUrl = testimonial.avatar 
                ? getImageUrl(testimonial.avatar) 
                : getPlaceholderAvatar()
              
              return (
                <motion.div
                  key={`${currentIndex}-${index}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ threshold: 0.9, once: false }}
                  transition={{ duration: 0.4, ease: 'easeOut', delay: index * 0.1 }}
                >
                  <TestimonialCard
                    quote={testimonial.quote}
                    name={testimonial.name}
                    position={testimonial.position}
                    organization={testimonial.organization}
                    avatar={avatarUrl}
                  />
                </motion.div>
              )
            })}
          </div>

          <button 
            className="carousel-arrow carousel-arrow-right"
            onClick={nextTestimonial}
            aria-label="Testimonio siguiente"
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </motion.section>
  )
}

export default TestimonialsCarousel

