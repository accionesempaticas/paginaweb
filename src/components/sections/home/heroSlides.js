// Datos del carousel hero (estático)
import { getImagePath } from '../../../config/images'
import { imagePaths } from '../../../config/images'

export const heroSlides = [
  {
    id: 1,
    title: "Consultorías que maximizan tu impacto",
    description: "Grupo EMPATIC es una consultora de impacto social que ofrece soluciones estratégicas en temas de sostenibilidad, tecnología y financiamiento.",
    ctaText: "Quiero una cotización",
    backgroundType: "notes",
    image: getImagePath(imagePaths.hero.slide1)
  },
  {
    id: 2,
    title: "Somos un equipo de consultores expertos",
    description: "Somos un equipo de profesionales expertos en sostenibilidad, tecnología y financiamiento. Consulta con especialistas y transforma tu organización.",
    ctaText: "Quiero ser consultor",
    backgroundType: "meeting",
    image: getImagePath(imagePaths.hero.slide2)
  },
  {
    id: 3,
    title: "Impactamos con empatía e innovación",
    description: "Nuestro propósito es empatizar con nuestros clientes y crear soluciones innovadoras centradas en sus necesidades y desarrollo.",
    ctaText: "Quiero una cotización",
    backgroundType: "handshake",
    image: getImagePath(imagePaths.hero.slide3)
  },
  {
    id: 4,
    title: "Con cada consultoría realizamos más acciones",
    description: "Un porcentaje de cada servicio se destina directamente a realizar impacto social real. Lo hacemos desde Acciones Empáticas, la plataforma empírica de Grupo Empatic.",
    ctaText: "Revisa nuestro impacto",
    backgroundType: "impact",
    image: getImagePath(imagePaths.hero.slide4)
  }
]

