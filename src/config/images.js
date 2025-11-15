/**
 * Configuración de imágenes
 */

// Importar imágenes estáticas del carousel
import carouselImagen1 from '../assets/images/home/carousel_imagen1.jpg'
import carouselImagen2 from '../assets/images/home/carousel_imagen2.jpg'
import carouselImagen3 from '../assets/images/home/carousel_imagen3.jpg'
import carouselImagen4 from '../assets/images/home/carousel_imagen4.jpg'

// Rutas de imágenes
export const imagePaths = {
  hero: {
    slide1: carouselImagen1,
    slide2: carouselImagen2,
    slide3: carouselImagen3,
    slide4: carouselImagen4,
  },

  testimonials: {
    avatar1: 'shared/testimonials/avatar-1.jpg',
    avatar2: 'shared/testimonials/avatar-2.jpg',
    avatar3: 'shared/testimonials/avatar-3.jpg',
    avatar4: 'shared/testimonials/avatar-4.jpg'
  }
}

export const getImagePath = (path) => {
  if (!path) return null
  
  if (typeof path === 'string') {
    if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('/')) {
      return path
    }
    return `/${path}`
  }
  
  return path
}

