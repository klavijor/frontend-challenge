# Frontend Challenge - Arquitectura y Design System

Solución técnica que implementa una arquitectura modular con Angular, compuesta por:

- **ds-tokens**: Librería de Design Tokens (colores, espaciados, tipografía)
- **ui-library**: Librería de componentes UI (Button, Card)
- **core-app**: Aplicación de demostración (Perfil de Usuario)

## Requisitos previos

- Node.js (v18 o superior)
- Angular CLI (v17 o superior)

## Instalación

1. Clonar el repositorio:
```bash
git clone <url-del-repositorio>
cd frontend-challenge
```

2. Instalar dependencias:
```bash
npm install
```

## Ejecución en desarrollo
```bash
ng serve core-app
```

Abrir en el navegador: `http://localhost:4200`

## Estructura del proyecto
```
frontend-challenge/
├── projects/
│   ├── ds-tokens/          # Design Tokens
│   │   └── src/lib/styles/
│   │       ├── _colors.scss
│   │       ├── _spacing.scss
│   │       ├── _typography.scss
│   │       └── _index.scss
│   │
│   ├── ui-library/         # Componentes UI
│   │   └── src/lib/
│   │       ├── button/
│   │       └── card/
│   │
│   └── core-app/           # Aplicación
│       └── src/app/
```

## Componentes

### Button

Botón reutilizable con múltiples variantes y estados.

**Inputs:**
| Input | Tipo | Default | Descripción |
|-------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'ghost'` | `'primary'` | Variante visual |
| `disabled` | `boolean` | `false` | Estado deshabilitado |
| `loading` | `boolean` | `false` | Estado de carga |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Tipo de botón HTML |

**Uso:**
```html
<lib-button variant="primary" [loading]="isLoading">
  Guardar
</lib-button>
```

### Card

Contenedor genérico con elevación configurable y content projection.

**Inputs:**
| Input | Tipo | Default | Descripción |
|-------|------|---------|-------------|
| `elevation` | `'none' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Nivel de sombra |

**Uso:**
```html
<lib-card elevation="lg">
  <h2>Título</h2>
  <p>Contenido aquí...</p>
</lib-card>
```

## Tecnologías utilizadas

- Angular 17+ (Standalone Components)
- TypeScript
- SCSS
- Design Tokens