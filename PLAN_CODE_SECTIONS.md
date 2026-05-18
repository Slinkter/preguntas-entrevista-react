# Plan de Implementación: Secciones de Código Diferenciadas

Este plan detalla la mejora de la presentación de los bloques de código en el `CornellTemplate`, transformándolos en secciones visualmente distintivas y alineadas con el nivel de dificultad de cada pregunta.

## 🎯 Objetivo
Sustituir el envoltorio genérico de código por una sección "premium" que utilice la paleta de colores del nivel (Esmeralda $\rightarrow$ Azul $\rightarrow$ Púrpura) para crear una conexión visual inmediata entre la dificultad del contenido y los ejemplos técnicos.

---

## 🚀 Fases de Implementación

### Fase 1: Nivel Principiante (Esmeralda) 🟢
*Objetivo: Establecer la base del nuevo diseño utilizando el color de acento esmeralda.*

- [ ] **Diseño de Interfaz**:
    - [ ] Crear un sistema de colores dinámicos basado en el `level` del post.
    - [ ] Añadir una etiqueta "CÓDIGO" en el header de la sección.
    - [ ] Implementar borde lateral grueso (accent border) con color esmeralda.
- [ ] **Implementación Técnica**:
    - [ ] Modificar la lógica de creación de `wrapper` en `CornellTemplate.tsx`.
    - [ ] Vincular la clase de color al `LEVEL_CLASSES`.
- [ ] **Validación**:
    - [ ] Verificar renderizado en posts de nivel 0.
    - [ ] Test de contraste y legibilidad en modo oscuro.

### Fase 2: Nivel Intermedio (Azul) 🔵
*Objetivo: Extender la funcionalidad y asegurar la consistencia en el nivel medio.*

- [ ] **Ajuste de Estilo**:
    - [ ] Validar que el color azul se adapte correctamente a la estructura de la sección.
    - [ ] Ajustar sombras y contrastes para el tono azul.
- [ ] **Validación**:
    - [ ] Verificar renderizado en posts de nivel 1.
    - [ ] Probar interactividad del botón "Copiar" con el nuevo estilo.

### Fase 3: Nivel Experto (Púrpura) 🟣
*Objetivo: Finalizar la implementación para los contenidos más avanzados.*

- [ ] **Ajuste de Estilo**:
    - [ ] Aplicar la paleta púrpura a los bloques de código.
    - [ ] Refinar detalles de brillo y profundidad para el tema experto.
- [ ] **Validación**:
    - [ ] Verificar renderizado en posts de nivel 2.
    - [ ] Auditoría visual final de todos los niveles.

---

## 🛠️ Detalles Técnicos de la Implementación

### Cambios en `CornellTemplate.tsx`
Se modificará el `useEffect` que procesa los bloques de código para:
1.  Leer la propiedad `level` del post.
2.  Asignar la clase correspondiente de `LEVEL_CLASSES` al `wrapper`.
3.  Inyectar el badge de "CÓDIGO" en el HTML del header.

### Criterios de Aceptación
- [ ] El código debe sentirse como una "entidad" separada del texto, no solo un bloque gris.
- [ ] El color de la sección debe coincidir estrictamente con el color del nivel del post.
- [ ] No debe haber degradación de rendimiento al procesar múltiples bloques de código.
- [ ] El botón de copiado debe mantener su funcionalidad y feedback visual.
