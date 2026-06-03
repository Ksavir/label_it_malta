# REACT_STRUCTURE

## Prompt para usar con la skill `vercel-react-best-practices`

Usa la skill `.agents/skills/vercel-react-best-practices` y actúa como un desarrollador senior especializado en React, Vercel, arquitectura frontend y colaboración en equipo.

Necesito que analices y reestructures este proyecto para que sea más mantenible, escalable y fácil de trabajar en equipo.

### Contexto actual

El proyecto actualmente parece tener una estructura simple con archivos sueltos en la raíz:

- index.html
- styles.css
- script.js
- README.md
- PLANNING.md
- netlify.toml
- .netlify/
- .agents/skills/
- skills-lock.json

### Objetivo

Reorganizar el proyecto siguiendo buenas prácticas modernas para React/Vercel, dejando una arquitectura clara, modular y preparada para crecimiento.

### Tareas principales

1. Convertir la estructura actual en una estructura recomendada para React/Vite o Next.js.
2. Separar responsabilidades en carpetas claras.
3. Migrar el HTML actual a componentes reutilizables.
4. Separar cada sección de la landing page en componentes independientes.
5. Convertir la lógica de script.js en módulos claros o hooks.
6. Organizar los estilos para que sean fáciles de mantener.
7. Eliminar archivos innecesarios o explicar cuáles deberían mantenerse.
8. Revisar si el proyecto debe usar Vercel en lugar de Netlify.
9. Crear o actualizar README.md, PLANNING.md, package.json y .gitignore.
10. Mantener intacto el diseño visual actual.
11. Mejorar accesibilidad, responsive design y performance.
12. Preparar el proyecto para colaboración en equipo.

### Estructura objetivo sugerida

src/
  assets/
  components/
  sections/
  data/
  hooks/
  utils/
  styles/
  App.jsx
  main.jsx

### Instrucciones importantes

- Revisar la estructura actual antes de modificar.
- Proponer primero un plan de reestructuración.
- Aplicar cambios gradualmente.
- Mantener commits lógicos.
- Evitar sobreingeniería.
- Priorizar claridad y mantenibilidad.

### Resultado esperado

El proyecto debe ejecutarse con:

npm install
npm run dev

Y generar build con:

npm run build

Además, actualizar la documentación para explicar:
- Qué hace el proyecto.
- Cómo instalarlo.
- Cómo ejecutarlo.
- Cómo está organizada la arquitectura.
- Cómo agregar nuevas secciones.
- Cómo desplegarlo en Vercel.
