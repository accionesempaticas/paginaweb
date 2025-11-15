/**
 * Configuración de testimonios (DINÁMICO)
 * 
 * Este es el único contenido dinámico que se carga desde repositorio/BD
 * Para agregar más testimonios, simplemente agrega un nuevo objeto al array
 */

import { imagePaths, getImagePath } from './images'

export const testimonials = [
  {
    id: 1,
    quote: "Grupo EMPATIC transformó nuestra organización con soluciones innovadoras y un enfoque centrado en las personas. Su compromiso y profesionalismo son excepcionales.",
    name: "María González",
    position: "Directora Ejecutiva",
    organization: "Fundación Social Progreso",
    avatar: getImagePath(imagePaths.testimonials.avatar1)
  },
  {
    id: 2,
    quote: "La asesoría recibida superó nuestras expectativas. Nos ayudaron a maximizar nuestro impacto social y ambiental con estrategias sostenibles y tecnológicas.",
    name: "Carlos Rodríguez",
    position: "Gerente de Proyectos",
    organization: "ONG Desarrollo Sostenible",
    avatar: getImagePath(imagePaths.testimonials.avatar2)
  },
  {
    id: 3,
    quote: "Excelente trabajo en transformación digital. Su enfoque empático y soluciones innovadoras nos permitieron alcanzar nuestros objetivos de manera efectiva.",
    name: "Ana Martínez",
    position: "Coordinadora de Innovación",
    organization: "Instituto de Investigación Social",
    avatar: getImagePath(imagePaths.testimonials.avatar3)
  },
  {
    id: 4,
    quote: "Profesionales comprometidos con el impacto social. Su acompañamiento fue clave para nuestro crecimiento institucional y desarrollo sostenible.",
    name: "Luis Fernández",
    position: "Director de Estrategia",
    organization: "Corporación Impacto Global",
    avatar: getImagePath(imagePaths.testimonials.avatar4)
  }
  // Agregar más testimonios aquí:
  // {
  //   id: 5,
  //   quote: "Nuevo testimonio...",
  //   name: "Nombre",
  //   position: "Cargo",
  //   organization: "Organización",
  //   avatar: getImagePath(imagePaths.testimonials.avatar5) // Agregar en images.js primero
  // }
]

