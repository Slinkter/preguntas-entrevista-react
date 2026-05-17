# Prompt Maestro y Plan de Transformación: React Wiki Professional Edition

## 🤖 Prompt Maestro para Optimización de Requerimientos

Copia este prompt para cualquier nueva sesión o agente que trabaje en este proyecto:

```text
Actúa como un 'Staff Software Engineer' y 'UI/UX Lead Designer' experto en documentación técnica.

PROYECTO:
Estamos manteniendo una wiki de Next.js/React (preguntas-entrevista-react) diseñada como una guía técnica exhaustiva de alta calidad. El contenido base (README.md) es inmutable, pero su presentación es minimalista, profesional y optimizada para la lectura.

METODOLOGÍA EXIGIDA:
1. UI/UX: Estilo "Minimalista Profesional" inspirado en Next.js/Stripe Docs. Uso de paleta de colores Zinc/Indigo, alta legibilidad, espaciado generoso y ausencia de elementos decorativos innecesarios.
2. Educación: Estructura clara de Pregunta/Respuesta. Cada tema incluye Conceptos Clave, la Respuesta técnica detallada, un Resumen ejecutivo y una Autoevaluación (Quiz).
3. Arquitectura: Feature-Sliced Design (FSD). Componentes desacoplados, tipos estrictos en TypeScript y separación clara de responsabilidades.
4. Interactividad: Buscador global rápido (Fuse.js), tests de autoevaluación dinámicos y navegación fluida entre niveles de dificultad.

INSTRUCCIÓN ACTUAL:
[INSERTA AQUÍ LA TAREA ESPECÍFICA]
Mantén la simplicidad y la elegancia técnica. Cada cambio debe priorizar la claridad del contenido y la experiencia de aprendizaje del desarrollador.
```

---

## 📋 Plan de Trabajo Realizado

### ✅ Fase 1: Limpieza y Simplificación UI/UX
- Eliminación de animaciones pesadas y elementos infantiles (cohetes, planetas, estrellas).
- Purga de más de 30 archivos y componentes redundantes (DiagramViewer, BookSection, Sidebar, etc.).
- Implementación de un diseño basado en Zinc e Indigo con enfoque en la documentación.

### ✅ Fase 2: Rediseño de Experiencia de Lectura
- Refactorización de `CornellTemplate` a un layout de columna única centrado.
- Mejora de la jerarquía visual: Título como "Pregunta" y contenido como "Respuesta".
- Optimización de `prose` (Tailwind Typography) para lectura técnica de larga duración.

### ✅ Fase 3: Corrección de Estilos de Código
- Implementación de un tema de PrismJS profesional y de alto contraste.
- Corrección de espaciados y tamaños de fuente en bloques de código.

### ✅ Fase 4: Optimización y Calidad
- Eliminación de bugs de linting y variables no utilizadas.
- Mejora del rendimiento al reducir la carga de Framer Motion.
- Verificación de accesibilidad y responsive design.
