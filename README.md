# Label it — Landing page

> Fase 01 · Marketing site estático para **Label it · Malta**, una marca de etiquetas personalizadas con estampado para niños (escuela, guardería, campamentos en Malta).

Esta fase entrega la **landing page completa** como HTML/CSS/JS vanilla, con todas las interacciones, animaciones y configurador funcional en cliente. Es la primera entrega visible del proyecto y el punto de partida para la migración futura a React/Next.js.

---

## 1. Contexto de la fase

| | |
|---|---|
| **Fase** | 01 — Marketing site |
| **Estado** | Completa, navegable, sin backend |
| **Stack** | HTML semántico · CSS moderno con `@layer` · JS vanilla modular |
| **Próxima fase** | Migración a Next.js + CMS + checkout real |

El brief original está en [`PLANNING.md`](./PLANNING.md) (paleta, secciones, tono, referencias visuales). La dirección estética final — **"Editorial Sticker Pack Magazine"** — se documenta más abajo.

---

## 2. Estructura del proyecto

```
Label_it/
├── PLANNING.md        # Brief original + notas de diseño
├── README.md          # Este archivo
├── SKILL.md           # Skill de diseño usada (frontend-design)
├── index.html         # Estructura semántica completa
├── styles.css         # Sistema de diseño en @layers
├── script.js          # Interactividad modular
└── .agents/           # Skills instaladas localmente
```

Sin build, sin dependencias, sin frameworks. Se abre directamente con doble clic en `index.html`.

---

## 3. Cómo abrir

No hay install. Dos opciones:

```bash
# Abrir directamente
open index.html

# O servir localmente (recomendado para que las fuentes carguen limpio)
python3 -m http.server 8000
# → http://localhost:8000
```

---

## 4. Sistema de diseño

### 4.1 Dirección estética

**Editorial Sticker Pack Magazine** — la marca se posiciona como una pequeña publicación/estudio que imprime etiquetas, no como una tienda genérica. Cada sección se siente como una página de revista:

- Numeración editorial (`№ 01 — Why us`, `№ 02 — How it works`…)
- Masthead superior con "Issue 01 · Autumn '26" y cinta animada
- Tarjetas estilo **sticker pegado** con sombra desplazada y esquina *peel*
- Halftone + grain fijo en toda la página
- Pull quotes en sección de reviews con tipografía editorial cursiva

### 4.2 Paleta

| Token | Hex | Uso |
|---|---|---|
| `--c-yellow` | `#F4BB01` | Primario, CTAs principales, acentos |
| `--c-coral` | `#FF5841` | Acento editorial, cursivas, hovers |
| `--c-sage` | `#6BAA75` | Confirmación, success state |
| `--c-ink` | `#1A1A1A` | Texto principal, bordes |
| `--c-paper` | `#FAF5E8` | Fondo cálido, superficies |
| `--c-cream` | `#F5EBD7` | Fondo secundario |
| `--c-sky` | `#A8D8E8` | Acento frío |
| `--c-blush` | `#FFD4D4` | Acento cálido suave |
| `--c-lemon` | `#F5E89B` | Acento amarillo pastel |

### 4.3 Tipografía

- **Display**: `Caprasimo` — titulares chunky con personalidad
- **Editorial**: `Fraunces` (variable, ital, opsz 9–144, SOFT 0–100) — acentos cursivos, números de sección, h2 con peso mixto
- **Body**: `Plus Jakarta Sans` — cuerpo limpio y moderno

Cargadas vía Google Fonts con `preconnect` y `display=swap`.

### 4.4 Espaciado y radios

- `--gutter: 28px` (móvil 20px)
- `--section-y: 120px` (móvil 80px)
- `--r-sm/md/lg/xl: 12 / 22 / 32 / 48px`
- `--r-pill: 999px` para botones y badges

### 4.5 Sombras

- `--sh-soft`: sombra baja para hovers sutiles
- `--sh-sticker`: sombra de tarjeta estilo sticker (incluye offset sólido)
- `--sh-card`: sombra con "suelo" negro para tarjetas interactivas

---

## 5. Arquitectura CSS

El archivo `styles.css` está organizado con `@layer` para cascada explícita y predecible:

```
@layer reset       → box-sizing, margin 0, focus-visible
@layer tokens      → design tokens (colores, type, spacing, motion)
@layer base        → body, h1-h4, container
@layer components  → .btn, .field, .swatch, .icon-btn, .avatar, .peel
@layer sections    → masthead, cover, exhibits, how, shop, try, fit, letters, faq, outro, footer
@layer utilities   → .reveal, prefers-reduced-motion
```

Esta organización facilita:
- Localizar y editar una sección sin ruido
- Sobrescribir tokens en un solo punto
- Migrar cada `section` a un componente React sin reescribir CSS

---

## 6. Arquitectura JavaScript

`script.js` usa el **module pattern con IIFE** y event delegation. Cada módulo es autocontenido:

| Módulo | Responsabilidad |
|---|---|
| `Year` | Setea el año en el footer |
| `MobileNav` | Toggle del menú hamburguesa, cierre con ESC y al hacer click en link |
| `Reveal` | IntersectionObserver para animaciones de entrada |
| `Path` | Dibuja el *Bright Path* SVG con `stroke-dashoffset` al entrar en viewport |
| `FAQ` | Acordeón con `aria-expanded` (un listener delegado en `.faq-list`) |
| `Configurator` | Live preview del sticker (nombre, 6 colores, 6 iconos) con bounce animation |
| `AddToCart` | Feedback visual de éxito (state temporal) |
| `StickyMasthead` | Toggle de clase `is-scrolled` para el header sticky |
| `Collage` | Parallax suave al mover el mouse sobre el cover (pausa la animación de float) |

**Decisiones clave**:
- **Event delegation** para FAQ y configurador → un solo listener por contenedor, funciona con HTML inyectado dinámicamente
- **`prefers-reduced-motion`** respetado a nivel módulo (no animar, dibujar path, matar parallax)
- **`matchMedia('(hover: hover)')`** para el parallax → no se activa en móvil/touch
- **Estado centralizado** en `state.config` para el configurador
- **Sin dependencias**, ~330 líneas total

---

## 7. Secciones de la landing

| # | Sección | Contenido |
|---|---|---|
| Hero / Cover | Headline `Name it. Stick it. Done.` + collage de 4 stickers (mochila, botella, camiseta, lunchbox) + 3 name tags flotantes + 4 sparkles + marquee ribbon |
| Exhibits | 4 cards numeradas (waterproof, iron-on, cute designs, made for Malta) con sombra sticker |
| How | 3 pasos conectados por un *Bright Path* SVG que se dibuja al entrar en viewport |
| Shop | 4 packs con peel corner, badge flotante, lista de items, precio desde €X.XX |
| Try | Configurador live con stage + form (input nombre, 6 swatches, 6 iconos, add-to-cart) |
| Perfect for | Grid de 8 categorías (uniformes, botellas, mochilas…) con fondos de color por tarjeta |
| Letters | 1 review lead grande + 2 reviews secundarios, todos con stars, avatar y firma de lugar (Sliema, Birkirkara, Mosta) |
| FAQ | 5 preguntas con `Q01–Q05` markers, acordeón animado |
| Outro | CTA final con sombra gruesa estilo sticker + 4 formas animadas de fondo |
| Footer | Colofón con marca, shop, help, follow + bottom bar |

---

## 8. Animaciones implementadas

Todas respetan `prefers-reduced-motion: reduce`.

| Animación | Tipo | Trigger |
|---|---|---|
| `stickerFloat` | CSS keyframes | Continuo, decorativo |
| `morph` (blobs) | CSS keyframes | Continuo, decorativo |
| `spark` | CSS keyframes | Continuo, decorativo |
| `tapeScroll` (marquee) | CSS keyframes | Continuo, decorativo |
| `reveal` (scroll in) | IntersectionObserver + transition | Scroll |
| `path-fill` (bright path) | IntersectionObserver + `stroke-dashoffset` | Scroll |
| `previewIn` / `previewBounce` | CSS keyframes | Carga / cambio en configurador |
| FAQ accordion | JS toggle + `max-height` transition | Click |
| Swatch/icon select | JS state + CSS transition | Click |
| Add to cart success | JS state + inline style | Click |
| Hover lift/rotate | CSS `:hover` transition | Hover (mouse) |
| Collage parallax | JS mouse move | Mouse move (desktop only) |
| Sticker peel corner | CSS `transform: scale` on hover | Hover |

---

## 9. Accesibilidad

- Skip-friendly: landmarks `<header>`, `<main>`, `<footer>` + `<nav aria-label>`
- Focus visible: outline amarillo de 3px con offset
- FAQ: `aria-expanded` en cada pregunta, sincronizado con el estado
- Mobile menu: `aria-expanded` + `aria-controls` en el burger
- Inputs: `<label for>` real (no placeholder-as-label)
- Radiogroups con `role="radiogroup"` y `aria-label`
- `prefers-reduced-motion` desactiva todas las animaciones de movimiento
- Contraste: texto negro sobre paper (16.7:1) y paper sobre ink (16.7:1)
- Iconos decorativos marcados con `aria-hidden="true"`

---

## 10. Responsive

Tres breakpoints principales:

- `> 920px` — desktop completo, 4 columnas en grids
- `560–920px` — tablet, 2 columnas en grids, collage del hero reducido
- `< 560px` — móvil, 1 columna, stickers del hero más compactos

Probado mentalmente para: iPhone SE (375), iPhone 14 (390), iPad (768), MacBook (1280+).

---

## 11. Pendientes / siguiente fase

Esta fase **no incluye**:

- [ ] Backend / checkout real (el botón "Add to cart" es demo)
- [ ] CMS para los packs (hoy hardcoded en HTML)
- [ ] Páginas de detalle de cada pack
- [ ] i18n (inglés / maltés)
- [ ] Imágenes reales (todo es SVG ilustrado)
- [ ] Integración con pasarela de pago
- [ ] Email capture para newsletter
- [ ] SEO avanzado (sitemap, schema.org)

### Migración a Next.js (fase 02)

El HTML y CSS están escritos pensando en la conversión:

- Cada `<section>` se mapea 1:1 a un componente
- Los `<article class="pack">` son data-driven → se vuelven props
- El configurador es un componente con state aislado
- Los SVGs ilustrados pueden extraerse a archivos `.svg` o mantenerse inline
- Las animaciones CSS se conservan tal cual
- Los módulos JS se mapean 1:1 a hooks/componentes

---

## 12. Notas de marca

- **Nombre**: Label it (con `it` en cursiva editorial)
- **Tagline implícito**: "Name it. Stick it. Done."
- **Tono editorial**: cálido, confiable, familiar, dirigido a padres ocupados en Malta
- **Subdominio mental**: una pequeña revista/estudio de impresión, no una tienda SaaS
- **Localización**: copy en inglés (target Malta), footer y email apuntan a `labelit.mt`
- **Slogan secundario (en reseñas)**: "From Sliema to Birżebbuġa, labels that travel."

---

## 13. Licencia y créditos

Proyecto privado. Tipografías vía Google Fonts (OFL). SVG illustrations originales. La referencia visual original (Dribbble "Bright Path") solo se usó como punto de partida, no se reproduce ningún asset.

---

*Hecho con cuidado para pequeños exploradores en Malta. ✦*
