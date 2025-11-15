# Componentes UI Base

Esta carpeta contiene componentes reutilizables que forman la base de la interfaz.

## Componentes Disponibles

### Button.jsx
Botón reutilizable con variantes:
- `primary`: Gradiente azul (color primario)
- `secondary`: Gradiente dorado (color secundario)
- `outline`: Borde con fondo transparente
- `ghost`: Fondo transparente

Tamaños: `small`, `medium`, `large`

### Card.jsx
Tarjeta base con variantes:
- `default`: Fondo con borde sutil
- `bordered`: Borde destacado
- `elevated`: Con sombra
- `glass`: Efecto glassmorphism

### Icon.jsx
Sistema unificado de iconos SVG:
- Navegación: `arrowLeft`, `arrowRight`, `arrowDown`, `play`
- Contacto: `location`, `email`, `phone`, `website`
- Social: `linkedin`
- Valores: `growth`, `empathy`, `innovation`, `commitment`
- Proceso: `diagnosis`, `planning`, `implementation`

### ReadMore.jsx
Componente para truncar y expandir contenido:
- Truncamiento automático por longitud
- Contenido expandible opcional
- Animaciones suaves

### GradientArrow.jsx
Flecha con gradiente animado:
- Gradiente animado
- Efecto hover
- Accesibilidad

## Uso

```jsx
import Button from './components/ui/Button'
import Card from './components/ui/Card'
import Icon from './components/ui/Icon'

// Button
<Button variant="primary" size="large" onClick={handleClick}>
  Click me
</Button>

// Card
<Card variant="glass" hoverable>
  Contenido de la tarjeta
</Card>

// Icon
<Icon name="arrowRight" size={24} color="#00CED1" />
```

## Principios

- **Reutilizables**: Pueden usarse en cualquier parte
- **Configurables**: Props para personalización
- **Consistentes**: Siguen el sistema de diseño
- **Accesibles**: Cumplen estándares de accesibilidad

