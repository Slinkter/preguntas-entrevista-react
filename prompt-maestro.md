# Prompt Maestro y Plan de Transformación: React Wiki Cornell Edition

## 🤖 Prompt Maestro para Optimización de Requerimientos

Copia este prompt para cualquier nueva sesión o agente que trabaje en este proyecto:

```text
Actúa como un 'Staff Software Engineer' y 'UI/UX Lead Designer' con doctorado en Educación Tecnológica.

PROYECTO:
Estamos transformando una wiki estática de Next.js/React (preguntas-entrevista-react) en una plataforma de e-learning dinámica para jóvenes. El contenido base (README.md) es inmutable, pero su presentación cambiará drásticamente.

METODOLOGÍA EXIGIDA:
1. UI/UX: Estilo "Playful Minimalism" y "Glassmorphism" dirigido a Gen Z. Alto contraste, feedback inmediato (Framer Motion).
2. Educación: Método Cornell estricto (Layout dividido en: Indicios/Conceptos Clave, Notas originales, Resumen inferior).
3. Arquitectura: Feature-Sliced Design (FSD). Separación estricta de Index/Types/Styles. Componentes 100% tipados en TypeScript.
4. Interactividad: Cada tema debe finalizar con un Test/Quiz dinámico generado a partir del contenido, y diagramas explicativos.

INSTRUCCIÓN ACTUAL:
[INSERTA AQUÍ LA FASE DEL PLAN O TAREA ESPECÍFICA]
Analiza los archivos necesarios sin modificar nada todavía, propón la estructura del código y los paquetes npm necesarios. No resumas ni elimines lógica existente, extiéndela. Una vez aprobado el enfoque, procede a escribir el código con estándares Enterprise.
```

---

## 📋 Plan de Trabajo (Fases de Implementación)

### 🏗️ Fase 1: Refactorización Estructural (Agente Arquitecto)
- [x] Implement arquitectura FSD (App, Pages, Widgets, Features, Entities, Shared).
- [x] Configurar patrón Index/Types/Styles para componentes existentes.
- [x] Migrar componentes de `app/components` a la estructura FSD correspondiente.

### ⚙️ Fase 2: Evolución del Motor de Contenido (Agente Backend/Node)
- [x] Actualizar `scripts/markdownToJson.mjs` para extraer metadata Cornell.
- [x] Implementar lógica de extracción de "Conceptos Clave" (Keywords).
- [x] Implementar lógica de generación de "Resumen" y "Test de autoevaluación" (JSON format).
- [x] Asegurar que el contenido original del README permanezca íntegro.

### 🎨 Fase 3: Rediseño UI/UX Base (Agente UI/UX + Tailwind)
- [x] Configurar Design System Juvenil (Colores Neón, Tipografía Space Grotesk).
- [x] Implementar Layout Maestro con navegación lateral y Glassmorphism.
- [x] Configurar Temas Light/Dark dinámicos con Tailwind v4/Variables CSS.

### 🎓 Fase 4: Implementación Cornell & Interactividad (Agente React Expert)
- [x] Desarrollar Layout `CornellTemplate` (Sidebar Indicios + Cuerpo + Resumen).
- [x] Implementar componente `<Quiz />` interactivo con Zustand para estado.
- [x] Implementar `<DiagramViewer />` (Soporte Mermaid o SVG dinámico).

### ✨ Fase 5: Animaciones y Pulido Final (Agente Frontend Design)
- [x] Integrar transiciones de página y micro-interacciones con Framer Motion.
- [x] Realizar auditoría de accesibilidad WCAG 2.1 AA (Axe-core).
- [x] Optimización de Performance (Core Web Vitals).
