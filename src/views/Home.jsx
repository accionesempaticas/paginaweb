import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

// Helper para scroll suave a sección con offset para header
const scrollToSection = (sectionId) => {
  if (!sectionId) return
  const selector = sectionId.startsWith('#') ? sectionId : `#${sectionId}`
  const element = document.querySelector(selector)
  if (element) {
    const headerHeight = 80
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
    const offsetPosition = elementPosition - headerHeight

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    })
  }
}

// Importar componentes UI
import Icon from '../components/ui/Icon'
import { MdLanguage } from 'react-icons/md'
import { FaChartLine, FaHeart, FaLightbulb, FaShieldAlt, FaChevronLeft, FaChevronRight, FaChevronDown } from 'react-icons/fa'
import GradientArrow from '../components/ui/GradientArrow'

// Importar componentes Layout
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'

// Importar componentes de Secciones
import TextBlock from '../components/sections/home/TextBlock'
import SectionTitle from '../components/sections/home/SectionTitle'
import ValueCard from '../components/sections/home/ValueCard'
import ProcessCard from '../components/sections/home/ProcessCard'
import TestimonialsCarousel from '../components/sections/home/TestimonialsCarousel'
import SuccessCaseCard from '../components/sections/home/SuccessCaseCard'

// Importar datos locales de cada sección
import { heroSlides } from '../components/sections/home/heroSlides'
import { values } from '../components/sections/home/values'
import { processSteps } from '../components/sections/home/process'
import { successCases } from '../components/sections/home/successCases'

// Importar testimonios dinámicos desde config
import { testimonials } from '../config/testimonials'

// Usar datos locales
const slides = heroSlides || []

// Datos de la sección "Nosotros"
const aboutParagraphs = [
  "Brindamos asesoría y acompañamiento a organizaciones públicas, privadas y del tercer sector en torno a estrategias de sostenibilidad, financiamiento y tecnología.",
  "Creemos en la empatía como pilar para comprender lo social, así como las necesidades de nuestros clientes, y utilizamos la tecnología como herramienta para crear soluciones innovadoras frente a los desafíos actuales.",
  "Acompañamos a nuestros clientes a crecer con propósito, generando un impacto positivo en su rubro, desarrollo institucional e impacto sostenible para la sociedad y el mundo.",
  "Nuestra misión es ofrecer soluciones estratégicas a organizaciones que buscan impacto social, sostenibilidad, financiamiento inteligente y transformación digital, a través de metodologías innovadoras y un enfoque centrado en las personas."
]

const aboutExpandedContent = [
  "Somos especialistas en identificar oportunidades de crecimiento sostenible que generen valor tanto para las organizaciones como para las comunidades que impactan.",
  "Nuestro equipo multidisciplinario combina experiencia en consultoría estratégica, tecnología, sostenibilidad y financiamiento para ofrecer soluciones integrales.",
  "Trabajamos con metodologías ágiles y enfoques centrados en el usuario, asegurando que cada proyecto tenga un impacto medible y sostenible."
]

// Los datos ya están importados arriba

function Home() {
  const navigate = useNavigate()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const aboutSectionRef = useRef(null)

  useEffect(() => {
    if (!isAutoPlaying || !slides || slides.length === 0) return
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, slides])

  const goToSlide = (index) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setIsAutoPlaying(false)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setIsAutoPlaying(false)
  }

  const scrollToAbout = () => {
    if (aboutSectionRef.current) {
      const headerHeight = 80
      const elementPosition = aboutSectionRef.current.getBoundingClientRect().top + window.pageYOffset
      const offsetPosition = elementPosition - headerHeight

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  // Funcionalidad real de botones
  const handleCtaClick = (ctaText) => {
    // Determinar la acción basada en el texto del CTA
    if (ctaText.includes('cotización') || ctaText.includes('Cotización')) {
      scrollToSection('#contacto')
    } else if (ctaText.includes('consultor') || ctaText.includes('Consultor')) {
      scrollToSection('#consultor-form')
    } else if (ctaText.includes('impacto') || ctaText.includes('Impacto')) {
      // Navegar a la página de Acciones Empáticas
      navigate('/acciones')
    } else {
      // Por defecto, hacer scroll a la sección nosotros
      scrollToAbout()
    }
  }

  const handlePlayVideo = () => {
    console.log('Abrir video')
  }

  // Validación y estado de carga
  if (!slides || slides.length === 0) {
    return (
      <div className="app" style={{ padding: '2rem', color: 'var(--color-text-primary)', textAlign: 'center', minHeight: '100vh', backgroundColor: 'var(--color-bg-primary)' }}>
        <Header />
        <div style={{ paddingTop: '100px' }}>
          <p>Cargando contenido...</p>
        </div>
        <Footer />
      </div>
    )
  }

  const currentSlideData = slides[currentSlide]
  
  if (!currentSlideData) {
    return (
      <div className="app" style={{ padding: '2rem', color: 'var(--color-text-primary)', textAlign: 'center', minHeight: '100vh', backgroundColor: 'var(--color-bg-primary)' }}>
        <Header />
        <div style={{ paddingTop: '100px' }}>
          <p>Error: No hay datos de slide disponibles</p>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="app" style={{ backgroundColor: 'var(--color-bg-primary)', color: 'var(--color-text-primary)', minHeight: '100vh' }}>
      <Header />
      
      {/* Hero Section con Carousel */}
      <section className="hero-section">
        <div className="hero-background">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`hero-bg-notes hero-bg-${index + 1} ${index === currentSlide ? 'active' : ''}`}
              style={{
                backgroundImage: slide.image ? `url(${slide.image})` : 'none',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            />
          ))}
        </div>
        <div className="hero-overlay"></div>
        
        {/* Flechas de navegación laterales */}
        <button 
          className="carousel-nav-side carousel-nav-left"
          onClick={prevSlide}
          aria-label="Slide anterior"
        >
          <FaChevronLeft />
        </button>
        <button 
          className="carousel-nav-side carousel-nav-right"
          onClick={nextSlide}
          aria-label="Slide siguiente"
        >
          <FaChevronRight />
        </button>

        <div className="hero-content">
          <div className="hero-text">
            {/* Badge/Tag */}
            <div className="hero-badge">
              <MdLanguage className="text-[#00CED1] text-lg" />
              <span>IMPACTO GLOBAL</span>
            </div>
            
            {/* Título con parte destacada */}
            <h1 className="hero-title">
              {(() => {
                const titleParts = currentSlideData.title.split(' ')
                const midPoint = Math.floor(titleParts.length / 2)
                const firstPart = titleParts.slice(0, midPoint).join(' ')
                const secondPart = titleParts.slice(midPoint).join(' ')
                return (
                  <>
                    <span className="hero-title-part-1">{firstPart}</span>
                    {' '}
                    <span className="hero-title-part-2">{secondPart}</span>
                  </>
                )
              })()}
            </h1>
            
            <p className="hero-description">{currentSlideData.description}</p>
            
            <div className="hero-buttons">
              <button 
                className="hero-btn hero-btn-primary"
                onClick={() => handleCtaClick(currentSlideData.ctaText)}
              >
                <Icon name="handshake" size={20} color="#000000" />
                <span>{currentSlideData.ctaText}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Indicador de scroll inferior */}
        <div className="hero-scroll-indicator">
          <div className="hero-scroll-text">EXPLORAR</div>
          <div className="hero-scroll-dots">
            {slides.map((_, index) => (
              <div
                key={index}
                className={`hero-scroll-dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Ir a slide ${index + 1}`}
              />
            ))}
          </div>
          <div 
            className="hero-scroll-arrow"
            onClick={scrollToAbout}
            style={{ cursor: 'pointer' }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                scrollToAbout()
              }
            }}
            aria-label="Scroll to next section"
          >
            <FaChevronDown className="text-white" size={24} />
          </div>
        </div>
      </section>

      {/* Sección Nosotros */}
      <motion.section 
        id="nosotros" 
        className="about-section" 
        ref={aboutSectionRef}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ threshold: 0.9, once: false }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="about-container">
          <SectionTitle
            title="NOSOTROS"
            subtitle="Quiénes somos y qué hacemos"
          />
          <TextBlock
            paragraphs={aboutParagraphs}
            expandedContent={aboutExpandedContent}
          />
          
        </div>
      </motion.section>

      {/* Sección Valores */}
      {values.length > 0 && (
        <motion.section 
          id="valores" 
          className="values-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ threshold: 0.9, once: false }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="values-container">
            <SectionTitle
              title="VALORES"
              subtitle="Nuestra filosofía es comprender las necesidades de nuestros clientes y crear soluciones innovadoras."
            />
            <div className="values-grid">
              {values.map((value, index) => {
                const valueIcons = {
                  growth: FaChartLine,
                  empathy: FaHeart,
                  innovation: FaLightbulb,
                  commitment: FaShieldAlt
                }
                const IconComponent = valueIcons[value.iconName]
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ threshold: 0.9, once: false }}
                    transition={{ duration: 0.4, ease: 'easeOut', delay: index * 0.1 }}
                  >
                    <ValueCard
                      icon={IconComponent && <IconComponent className="text-[#00CED1] text-4xl" />}
                      title={value.title}
                      description={value.description}
                      expandedDescription={value.expandedDescription}
                    />
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.section>
      )}

      {/* Sección Proceso */}
      {processSteps.length > 0 && (
        <motion.section 
          id="proceso" 
          className="process-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ threshold: 0.9, once: false }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="process-container">
            <SectionTitle
              title="METODOLOGÍA"
              subtitle="En Grupo EMPATIC creemos que el crecimiento estratégico requiere de una visión integral. 
Nuestra metodología sigue tres fases claves que garantizan un impacto real y medible, aplicando un enfoque integral, estratégico y orientado a resultados. 
Nos basamos en metodologías probadas en consultorías empresariales."
            />
            {/* Flecha horizontal arriba de los cards */}
            <div className="process-arrow-top">
              <GradientArrow className="process-arrow-horizontal" />
            </div>
            {/* Cards en una sola línea */}
            <div className="process-steps">
              {processSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ threshold: 0.9, once: false }}
                  transition={{ duration: 0.4, ease: 'easeOut', delay: index * 0.15 }}
                >
                  <ProcessCard
                    number={step.number}
                    title={step.title}
                    description={step.description}
                    icon={<Icon name={step.iconName} size={32} color={step.iconColor} />}
                    iconColor={step.iconColor}
                    image={step.image}
                    expandedContent={step.expandedContent}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* Sección Testimonios */}
      {testimonials.length > 0 && (
        <TestimonialsCarousel testimonials={testimonials} />
      )}

      {/* Sección Casos de Éxito */}
      {successCases.length > 0 && (
        <motion.section 
          id="casos-exito" 
          className="success-cases-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ threshold: 0.9, once: false }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="success-cases-container">
            <SectionTitle
              title="CASOS DE ÉXITO"
              subtitle="En Grupo Empathic transformamos desafíos sociales en soluciones sostenibles.
 Conoce algunos de nuestros casos más representativos de impacto y colaboración."
            />
            <div className="success-cases-grid">
              {successCases.map((successCase, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ threshold: 0.9, once: false }}
                  transition={{ duration: 0.4, ease: 'easeOut', delay: index * 0.1 }}
                >
                  <SuccessCaseCard
                    category={successCase.category}
                    description={successCase.description}
                    image={successCase.image}
                    expandedContent={successCase.expandedContent}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default Home
