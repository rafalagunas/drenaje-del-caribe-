# Botón Flotante - Documentación

## Descripción
Un componente de botón flotante moderno y personalizable para React/Next.js con TypeScript.

## Características
- ✅ Posicionamiento flexible (4 esquinas)
- ✅ Múltiples tamaños (small, medium, large)
- ✅ Variantes de color (primary, secondary, accent)
- ✅ Animaciones suaves
- ✅ Responsive design
- ✅ Accesibilidad incluida
- ✅ Soporte para iconos y texto
- ✅ Efectos hover y active

## Uso Básico

```tsx
import FloatingButton from '../components/FloatingButton';

// Botón básico
<FloatingButton
    onClick={() => console.log('Click!')}
    icon="📞"
    text="Contactar"
/>
```

## Props Disponibles

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `onClick` | `() => void` | - | Función que se ejecuta al hacer click |
| `icon` | `React.ReactNode` | - | Icono a mostrar (emoji, SVG, etc.) |
| `text` | `string` | - | Texto del botón (para accesibilidad) |
| `position` | `'bottom-right' \| 'bottom-left' \| 'top-right' \| 'top-left'` | `'bottom-right'` | Posición del botón |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Tamaño del botón |
| `variant` | `'primary' \| 'secondary' \| 'accent'` | `'primary'` | Variante de color |
| `className` | `string` | `''` | Clases CSS adicionales |

## Ejemplos de Uso

### 1. Botón de WhatsApp
```tsx
<FloatingButton
    onClick={() => window.open('https://wa.me/1234567890', '_blank')}
    icon="💬"
    text="WhatsApp"
    position="bottom-right"
    variant="primary"
/>
```

### 2. Botón de Volver Arriba
```tsx
<FloatingButton
    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    icon="⬆️"
    text="Volver arriba"
    position="bottom-right"
    size="small"
    variant="secondary"
/>
```

### 3. Botón de Contacto
```tsx
<FloatingButton
    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
    icon="📧"
    text="Contacto"
    position="bottom-left"
    variant="accent"
/>
```

### 4. Botón con Icono SVG
```tsx
const PhoneIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
);

<FloatingButton
    onClick={handleCall}
    icon={<PhoneIcon />}
    text="Llamar"
    variant="primary"
/>
```

## Personalización CSS

El botón usa las variables CSS de tu tema. Puedes personalizar los colores modificando las variables en `globals.css`:

```css
:root {
    --primary: 203 89% 53%;        /* Color principal */
    --primary-foreground: 0 0% 100%; /* Color del texto */
    --secondary: 210 40% 96.1%;    /* Color secundario */
    --accent: 203 89% 53%;         /* Color de acento */
    --ring: 203 89% 53%;           /* Color del outline en focus */
}
```

## Posiciones Disponibles

- `bottom-right`: Esquina inferior derecha (por defecto)
- `bottom-left`: Esquina inferior izquierda
- `top-right`: Esquina superior derecha
- `top-left`: Esquina superior izquierda

## Tamaños Disponibles

- `small`: 3rem × 3rem (48px × 48px)
- `medium`: 4rem × 4rem (64px × 64px) - por defecto
- `large`: 5rem × 5rem (80px × 80px)

## Variantes de Color

- `primary`: Color principal del tema
- `secondary`: Color secundario con borde
- `accent`: Color de acento

## Características Técnicas

- **Responsive**: Se adapta automáticamente a dispositivos móviles
- **Accesible**: Incluye `aria-label` y estilos de focus
- **Animaciones**: Transiciones suaves con `cubic-bezier`
- **Performance**: Optimizado con `transform` y `will-change`
- **Dark Mode**: Soporte automático para modo oscuro

## Notas de Implementación

1. El botón se posiciona con `position: fixed`
2. Tiene un `z-index: 1000` para estar por encima del contenido
3. Incluye animación de entrada al cargar
4. Efectos hover y active para mejor UX
5. Soporte para gestos táctiles en móviles 