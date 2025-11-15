import { createBrowserRouter } from 'react-router-dom'
import Home from '../views/Home.jsx'
import Consultorias from '../views/Consultorias.jsx'
import EmpaticAcademy from '../views/EmpaticAcademy.jsx'
import AccionesEmpaticas from '../views/AccionesEmpaticas.jsx'
import Novedades from '../views/Novedades.jsx'
import TiendaEmpatica from '../views/TiendaEmpatica.jsx'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/consultorias',
    element: <Consultorias />,
  },
  {
    path: '/academy',
    element: <EmpaticAcademy />,
  },
  {
    path: '/acciones',
    element: <AccionesEmpaticas />,
  },
  {
    path: '/novedades',
    element: <Novedades />,
  },
  {
    path: '/tienda',
    element: <TiendaEmpatica />,
  },
])

