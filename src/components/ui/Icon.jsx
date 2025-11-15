// Componente unificado de iconos estandarizados
import './Icon.css'

const Icon = ({ name, size = 24, color = 'currentColor', className = '' }) => {
  const iconMap = {
    // Navegación
    arrowLeft: (
      <path d="M15 18L9 12L15 6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    ),
    arrowRight: (
      <path d="M9 18L15 12L9 6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    ),
    arrowDown: (
      <path d="M6 9L12 15L18 9" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    ),
    play: (
      <>
        <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2"/>
        <path d="M10 8L16 12L10 16V8Z" fill={color}/>
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2"/>
        <path d="M2 12H22" stroke={color} strokeWidth="2"/>
        <path d="M12 2C14.5013 5.73835 16.0018 9.23061 16.5 12.5C16.9982 15.7694 18.4987 19.2616 21 23C17.2616 20.4987 13.7694 18.9982 10.5 18.5C7.23061 18.0018 3.73835 16.5013 0 14C3.73835 11.4987 7.23061 9.99818 10.5 9.5C13.7694 9.00182 17.2616 7.50128 21 5C18.4987 8.73835 16.9982 12.2306 16.5 15.5C16.0018 18.7694 14.5013 22.2616 12 25" stroke={color} strokeWidth="2"/>
      </>
    ),
    handshake: (
      <>
        <path d="M11 14H9C8.46957 14 7.96086 14.2107 7.58579 14.5858C7.21071 14.9609 7 15.4696 7 16V18C7 18.5304 7.21071 19.0391 7.58579 19.4142C7.96086 19.7893 8.46957 20 9 20H13C13.5304 20 14.0391 19.7893 14.4142 19.4142C14.7893 19.0391 15 18.5304 15 18V16C15 15.4696 14.7893 14.9609 14.4142 14.5858C14.0391 14.2107 13.5304 14 13 14H11" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 14V12C12 11.4696 12.2107 10.9609 12.5858 10.5858C12.9609 10.2107 13.4696 10 14 10H16C16.5304 10 17.0391 10.2107 17.4142 10.5858C17.7893 10.9609 18 11.4696 18 12V14" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 14V12C12 11.4696 11.7893 10.9609 11.4142 10.5858C11.0391 10.2107 10.5304 10 10 10H8C7.46957 10 6.96086 10.2107 6.58579 10.5858C6.21071 10.9609 6 11.4696 6 12V14" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 8L7 6" stroke={color} strokeWidth="2" strokeLinecap="round"/>
        <path d="M15 8L17 6" stroke={color} strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 4V6" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      </>
    ),
    // Contacto
    location: (
      <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 4.94821 5.61305 7.5 5.61305C10.0518 5.61305 12 7.61305 12 10C12 7.61305 13.9482 5.61305 16.5 5.61305C19.0518 5.61305 21 7.61305 21 10Z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    ),
    email: (
      <>
        <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22 6L12 13L2 6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </>
    ),
    phone: (
      <path d="M22 16.92V19.92C22.0011 20.1985 21.9441 20.4742 21.8325 20.7292C21.7209 20.9842 21.5573 21.2126 21.3522 21.3992C21.1472 21.5858 20.9053 21.7262 20.6413 21.811C20.3773 21.8958 20.0971 21.9234 19.82 21.892C16.7428 21.4941 13.787 20.5344 11.19 19.08C8.77382 17.7261 6.72533 15.6776 5.37143 13.26C3.89997 10.5902 2.94121 7.57197 2.57143 4.43C2.54006 4.15323 2.56764 3.87332 2.65238 3.60948C2.73712 3.34564 2.87735 3.10378 3.06375 2.89869C3.25015 2.69361 3.47847 2.52997 3.73342 2.41828C3.98838 2.30659 4.26407 2.24952 4.54286 2.25H7.54286C8.07569 2.24896 8.59241 2.44826 8.99578 2.80876C9.39915 3.16926 9.66227 3.66657 9.73714 4.21C9.94649 5.68028 10.3455 7.11872 10.9229 8.49C11.0552 8.79994 11.1203 9.13617 11.1134 9.47521C11.1065 9.81425 11.0278 10.1474 10.8829 10.45L9.09286 13.86C10.8161 16.7512 13.2488 19.1839 16.14 20.9071L19.55 19.1171C19.8526 18.9722 20.1858 18.8935 20.5248 18.8866C20.8638 18.8797 21.2001 18.9448 21.51 19.0771C22.8813 19.6545 24.3197 20.0535 25.79 20.2629C26.3334 20.3377 26.8307 20.6009 27.1912 21.0042C27.5517 21.4076 27.751 21.9243 27.75 22.4571Z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    ),
    website: (
      <>
        <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2"/>
        <path d="M2 12H22" stroke={color} strokeWidth="2"/>
        <path d="M12 2C14.5013 5.73835 16.0018 9.23061 16.5 12.5C16.9982 15.7694 18.4987 19.2616 21 23C17.2616 20.4987 13.7694 18.9982 10.5 18.5C7.23061 18.0018 3.73835 16.5013 0 14C3.73835 11.4987 7.23061 9.99818 10.5 9.5C13.7694 9.00182 17.2616 7.50128 21 5C18.4987 8.73835 16.9982 12.2306 16.5 15.5C16.0018 18.7694 14.5013 22.2616 12 25" stroke={color} strokeWidth="2"/>
      </>
    ),
    // Social
    linkedin: (
      <path d="M16 8C17.5913 8 19.1174 8.63214 20.2426 9.75736C21.3679 10.8826 22 12.4087 22 14V21H18V14C18 13.4696 17.7893 12.9609 17.4142 12.5858C17.0391 12.2107 16.5304 12 16 12C15.4696 12 14.9609 12.2107 14.5858 12.5858C14.2107 12.9609 14 13.4696 14 14V21H10V14C10 12.4087 10.6321 10.8826 11.7574 9.75736C12.8826 8.63214 14.4087 8 16 8Z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    ),
    // Valores
    growth: (
      <>
        <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 17L12 22L22 17" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 12L12 17L22 12" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12" cy="12" r="2" fill={color}/>
      </>
    ),
    empathy: (
      <>
        <path d="M8 10C8 8.89543 8.89543 8 10 8C11.1046 8 12 8.89543 12 10V12" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 10C16 8.89543 15.1046 8 14 8C12.8954 8 12 8.89543 12 10V12" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 12V14C12 15.1046 11.1046 16 10 16H8C6.89543 16 6 15.1046 6 14V12" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 12V14C12 15.1046 12.8954 16 14 16H16C17.1046 16 18 15.1046 18 14V12" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 10L6 8" stroke={color} strokeWidth="2" strokeLinecap="round"/>
        <path d="M16 10L18 8" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      </>
    ),
    innovation: (
      <>
        <path d="M9 21H15M12 3C13.6569 3 15 4.34315 15 6C15 7.65685 13.6569 9 12 9C10.3431 9 9 7.65685 9 6C9 4.34315 10.3431 3 12 3Z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 9V21" stroke={color} strokeWidth="2" strokeLinecap="round"/>
        <path d="M8 12L12 16L16 12" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </>
    ),
    commitment: (
      <>
        <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2"/>
        <circle cx="12" cy="12" r="6" stroke={color} strokeWidth="2"/>
        <circle cx="12" cy="12" r="2" fill={color}/>
        <path d="M12 2L12 6" stroke={color} strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 18L12 22" stroke={color} strokeWidth="2" strokeLinecap="round"/>
        <path d="M2 12L6 12" stroke={color} strokeWidth="2" strokeLinecap="round"/>
        <path d="M18 12L22 12" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      </>
    ),
    // Proceso
    diagnosis: (
      <>
        <circle cx="11" cy="11" r="8" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M21 21L16.65 16.65" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M11 8V14" stroke={color} strokeWidth="2" strokeLinecap="round"/>
        <path d="M8 11H14" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      </>
    ),
    planning: (
      <>
        <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 2V8H20" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 13H8" stroke={color} strokeWidth="2" strokeLinecap="round"/>
        <path d="M16 17H8" stroke={color} strokeWidth="2" strokeLinecap="round"/>
        <path d="M10 9H9H8" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      </>
    ),
    implementation: (
      <>
        <path d="M4.5 16.5C4.5 16.5 6 14 10 14C14 14 15.5 16.5 15.5 16.5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 14V22" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 12L12 8L16 12" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 8V2" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </>
    ),
  }

  const iconSvg = iconMap[name]

  if (!iconSvg) {
    console.warn(`Icon "${name}" not found`)
    return null
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`icon icon-${name} ${className}`}
      aria-hidden="true"
    >
      {iconSvg}
    </svg>
  )
}

export default Icon

