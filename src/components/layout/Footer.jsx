import { Link, useLocation } from 'react-router-dom'
import SocialMediaIcons from '../ui/SocialMediaIcons'
import { MdLocationOn, MdEmail, MdPhone, MdLanguage } from 'react-icons/md'
import logo from '../../assets/images/icono empatic.png'

// Datos del footer
const footerData = {
  company: {
    name: "GRUPO EMPATIC",
    description: "Grupo EMPATIC es una consultora de impacto social que brinda soluciones estratégicas en áreas de sostenibilidad, tecnología y financiamiento."
  },
  contact: {
    location: "Ciudad de Lima, Perú",
    email: "contacto@grupoempatic.com",
    phone: "+51 974 131 951",
    website: "grupoempatic.com"
  },
  socialMedia: [
    { name: "linkedin", icon: "in", url: "https://linkedin.com/company/grupoempatic" },
    { name: "tiktok", icon: "♪", url: "https://tiktok.com/@grupoempatic" },
    { name: "spotify", icon: "♫", url: "https://spotify.com/..." }
  ],
  links: [
    { text: "Nosotros", href: "/#nosotros" },
    { text: "Consultorías", href: "/consultorias" },
    { text: "Empatic Academy", href: "/academy" },
    { text: "Acciones Empáticas", href: "/acciones" },
    { text: "Novedades", href: "/novedades" },
    { text: "Tienda Empática", href: "/tienda" }
  ],
  legal: [
    { text: "Buzón de sugerencias", href: "#sugerencias" },
    { text: "Términos y condiciones", href: "#terminos" },
    { text: "Libro de reclamaciones", href: "#reclamaciones" },
    { text: "Política de privacidad", href: "#privacidad" },
    { text: "Aviso de cookies", href: "#cookies" }
  ],
  copyright: "Derechos de autor @2025 Grupo Empatic"
}

// Helper para scroll suave a sección
const scrollToSection = (sectionId) => {
  if (!sectionId) return
  const selector = sectionId.startsWith('#') ? sectionId : `#${sectionId}`
  const element = document.querySelector(selector)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

function Footer() {
  const location = useLocation()

  const handleLinkClick = (e, href) => {
    // Si es un hash interno (#)
    if (href.startsWith('#')) {
      // Si estamos en home, usar scroll suave
      if (location.pathname === '/') {
        e.preventDefault()
        scrollToSection(href)
      } else {
        // Si estamos en otra página, redirigir a home con hash
        e.preventDefault()
        window.location.href = `/${href}`
      }
    }
    // Si es una ruta relativa que comienza con /
    else if (href.startsWith('/') && !href.startsWith('//')) {
      // Dejar que Link maneje la navegación
      return
    }
    // Si es un enlace externo o mailto/tel, dejar que el navegador lo maneje
  }

  return (
    <footer className="footer">
      <div className="footer-separator"></div>
      
      <div className="footer-content">
        <div className="footer-column">
          <h3 className="footer-column-title">{footerData.company.name}</h3>
          <div className="footer-logo">
            <div className="logo-icon">
              <img src={logo} alt="Grupo Empatic" />
            </div>
          </div>
          <p className="footer-description">
            {footerData.company.description}
          </p>
        </div>

        <div className="footer-column">
          <h3 className="footer-column-title">CONTACTO</h3>
          <div className="contact-info">
            <div className="contact-item">
              <MdLocationOn className="contact-icon" />
              <span>{footerData.contact.location}</span>
            </div>
            <div className="contact-item">
              <MdEmail className="contact-icon" />
              <a href={`mailto:${footerData.contact.email}`}>{footerData.contact.email}</a>
            </div>
            <div className="contact-item">
              <MdPhone className="contact-icon" />
              <a href={`tel:${footerData.contact.phone.replace(/\s/g, '')}`}>{footerData.contact.phone}</a>
            </div>
            <div className="contact-item">
              <MdLanguage className="contact-icon" />
              <a href={`https://${footerData.contact.website}`} target="_blank" rel="noopener noreferrer">{footerData.contact.website}</a>
            </div>
          </div>
          <div className="footer-social">
            <SocialMediaIcons icons={footerData.socialMedia} />
          </div>
        </div>

        <div className="footer-column">
          <h3 className="footer-column-title">ENLACES</h3>
          <nav className="footer-nav">
            {footerData.links.map((link, index) => {
              // Si es un hash, usar <a> con scroll
              if (link.href.startsWith('#')) {
                return (
                  <a 
                    key={index} 
                    href={link.href} 
                    className="footer-link"
                    onClick={(e) => handleLinkClick(e, link.href)}
                  >
                    {link.text}
                  </a>
                )
              }
              // Si es una ruta, usar Link
              return (
                <Link 
                  key={index} 
                  to={link.href} 
                  className="footer-link"
                >
                  {link.text}
                </Link>
              )
            })}
          </nav>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-legal">
          {footerData.legal.map((legal, index) => (
            <span key={index}>
              <a 
                href={legal.href} 
                className="legal-link"
                onClick={(e) => handleLinkClick(e, legal.href)}
              >
                {legal.text}
              </a>
              {index < footerData.legal.length - 1 && <span className="legal-separator">|</span>}
            </span>
          ))}
        </div>
        <p className="footer-copyright">
          {footerData.copyright}
        </p>
      </div>
    </footer>
  )
}

export default Footer

