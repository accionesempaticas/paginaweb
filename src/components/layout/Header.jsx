import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaBars, FaTimes } from 'react-icons/fa'
import logo from '../../assets/images/icono empatic.png'

// Helper para scroll suave a sección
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

function Header() {
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Cerrar menú mobile al cambiar de ruta
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location.pathname])

  // Prevenir scroll del body cuando el menú está abierto
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  const handleNavClick = (e, sectionId) => {
    // Cerrar menú mobile
    setIsMobileMenuOpen(false)
    
    // Si estamos en home, usar scroll suave
    if (location.pathname === '/') {
      e.preventDefault()
      setTimeout(() => scrollToSection(sectionId), 100)
    }
    // Si estamos en otra página, redirigir a home con hash
    else if (sectionId.startsWith('#')) {
      e.preventDefault()
      window.location.href = `/${sectionId}`
    }
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const navLinks = [
    { text: 'NOSOTROS', href: '/#nosotros', sectionId: '#nosotros' },
    { text: 'CONSULTORIAS', href: '/consultorias', sectionId: null },
    { text: 'EMPATIC ACADEMY', href: '/academy', sectionId: null },
    { text: 'ACCIONES EMPÁTICAS', href: '/acciones', sectionId: null },
    { text: 'NOVEDADES', href: '/novedades', sectionId: null }
  ]

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo-container" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="logo-icon">
            <img src={logo} alt="Empatic" />
          </div>
          <span className="logo-text">EMPATIC</span>
        </Link>
        
        {/* Desktop Menu */}
        <nav className="nav-menu">
          {navLinks.map((link, index) => (
            link.sectionId ? (
              <a 
                key={index}
                href={link.href} 
                className="nav-link" 
                onClick={(e) => handleNavClick(e, link.sectionId)}
              >
                {link.text}
              </a>
            ) : (
              <Link 
                key={index}
                to={link.href} 
                className="nav-link"
              >
                {link.text}
              </Link>
            )
          ))}
        </nav>
        
        <Link 
          to="/tienda" 
          className="cta-header"
        >
          TIENDA EMPÁTICA
        </Link>

        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-button"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`mobile-menu-overlay ${isMobileMenuOpen ? 'active' : ''}`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Mobile Menu */}
      <nav className={`mobile-menu ${isMobileMenuOpen ? 'active' : ''}`}>
        {navLinks.map((link, index) => (
          link.sectionId ? (
            <a 
              key={index}
              href={link.href} 
              className="mobile-nav-link" 
              onClick={(e) => handleNavClick(e, link.sectionId)}
            >
              {link.text}
            </a>
          ) : (
            <Link 
              key={index}
              to={link.href} 
              className="mobile-nav-link"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.text}
            </Link>
          )
        ))}
        <Link 
          to="/tienda" 
          className="mobile-nav-link mobile-cta"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          TIENDA EMPÁTICA
        </Link>
      </nav>
    </header>
  )
}

export default Header

