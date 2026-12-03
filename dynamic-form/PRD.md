# PRD — Dynamic Form

Documento de producto para que **TestSprite** sepa qué es esta aplicación, qué hace y qué debe verificar.

## 1. Resumen

**Dynamic Form** es una aplicación web de una sola página (SPA) construida con **React + Vite + react-bootstrap**. Presenta una landing con una cabecera, una introducción, una sección de servicios y un **formulario dinámico de 3 pasos** en el que el usuario elige una fruta, selecciona aficiones y deja un comentario.

No tiene backend: es una demo de frontend. El estado se guarda parcialmente en `localStorage` del navegador.

- **URL local:** `http://localhost:5173`
- **Comando:** `npm run dev`
- **Idioma de la interfaz:** inglés (con textos de ejemplo tipo *lorem ipsum*).

## 2. Stack técnico

| Elemento | Tecnología |
| --- | --- |
| Framework | React 19 |
| Build/dev server | Vite 8 |
| UI | react-bootstrap 2 + Bootstrap 5 |
| Selector múltiple | react-select 5 |
| Estilos | CSS global + Bootstrap |
| Persistencia | `localStorage` (sin servidor) |

## 3. Estructura de la página (de arriba a abajo)

1. **Navbar** (barra superior oscura).
2. **Introduction / Hero** (bienvenida y llamadas a la acción).
3. **Services** (3 tarjetas de cursos).
4. **Dynamic Form** (formulario de 3 pasos, ancla `#dynamic-form`).

## 4. Funcionalidades

### 4.1 Navbar

- Muestra la marca **“Dynamic Form”** (`Dynamic` + `Form` en negrita) como enlace.
- Muestra el texto **“Signed in as: Rafa Tárrega”**, donde “Rafa Tárrega” es un enlace externo (`https://rafatarrega.com`) que abre en pestaña nueva.
- Incluye un botón de menú responsive (`Navbar.Toggle`).

### 4.2 Introduction (Hero)

- Título: **“Welcome to dynamic form that you will do everything that you want”**.
- Párrafo descriptivo (texto *lorem ipsum*).
- Dos botones **“Get in touch”** (sin acción real, solo decorativos).
- Enlace **“Start to create”** que hace scroll hasta el formulario (`#dynamic-form`).

### 4.3 Services

- Título **“Services”** y subtítulo **“Check my services”**.
- Tres tarjetas, cada una con imagen, título, subtítulo y enlace de pie:
  1. **Wordpress Course** — “Lear all about this great CMS” — “Go to the course ➡️”.
  2. **Prestashop Course** — “Lear all about this great CMS” — “Go to the course ➡️”.
  3. **React Course** — “Lear all about this great CMS” — “Go to the course ➡️”.
- Las imágenes se cargan desde `src/assets/img/` (`hbo.jpeg`, `netflix.jpeg`, `prime.jpeg`).
- Los enlaces de las tarjetas apuntan a `#!` (no navegan a ningún sitio real).

### 4.4 Dynamic Form (formulario de 3 pasos)

Contenedor con título **“Fill the form”** y contador **“Step {n} of 3”**.

**Navegación:**

- **“Next Step”** avanza un paso. Límite: no pasa del paso 3.
- **“Before Step”** retrocede un paso. Límite: no baja del paso 1.
- **“Before Step”** solo se muestra en los pasos 2 y 3.
- **“Next Step”** solo se muestra en los pasos 1 y 2.
- El contador debe reflejar siempre el paso actual (`Step 1 of 3`, `Step 2 of 3`, `Step 3 of 3`).

#### Paso 1 — Elegir fruta

- Título: **“Choose your favorite fruit”**.
- Instrucción: “Select your fruit and then click the button 'Next step'”.
- Tres tarjetas seleccionables:
  - 🍅 **Tomato**
  - 🫐 **Blueberries**
  - 🍌 **Banana**
- Al hacer clic en una tarjeta:
  - Se marca visualmente como seleccionada (clase `selected-card`).
  - Se guarda en `localStorage`: `fruitName` (nombre) e `iconFruit` (emoji).
- Solo puede haber una fruta seleccionada a la vez.

#### Paso 2 — Aficiones

- Título: **“Select your favorite sport”** y subtítulo “Tell me about your bobbies”.
- **Selector múltiple** (`react-select`, buscable) con 7 opciones:
  Football ⚽, Computer 💻, Play 🎮, Play Music 🎼, Photography 📷, Swim 🥽, Run 👟.
- Permite seleccionar **varias** aficiones, buscar por texto y quitarlas.
- Campo de texto libre **“Do you want to add more?”** (placeholder `Karate`).
- Persistencia:
  - `hobbies`: array JSON con las opciones seleccionadas.
  - `adittionalHobbie`: texto libre.
- Al volver al Paso 2 (desde el Paso 3 o recargando), **la selección y el texto deben restaurarse** desde `localStorage`.

#### Paso 3 — Comentario

- Título: **“Third Step”** y “Do you want to add any comment?”.
- `textarea` con etiqueta **“Comments”** (placeholder “Leave a comment”).
- Botón/enlace **“View result”** (actualmente solo registra en consola).

## 5. Flujos de usuario a validar

1. **Carga inicial:** la página muestra navbar, hero, servicios y formulario sin errores.
2. **Scroll:** “Start to create” lleva al formulario.
3. **Recorrido completo:** Paso 1 → elegir fruta → Next → Paso 2 → elegir aficiones + texto → Next → Paso 3 → escribir comentario.
4. **Navegación atrás:** Paso 3 → Before → Paso 2 (datos conservados) → Before → Paso 1.
5. **Límites:** en Paso 1 no existe “Before Step”; en Paso 3 no existe “Next Step”.
6. **Persistencia:** recargar la página y volver al Paso 2 mantiene hobbies y texto adicional.

## 6. Qué debe probar TestSprite (prioridad)

### Alta prioridad

- [ ] La app carga en `http://localhost:5173` sin errores en consola ni recursos 404.
- [ ] El navbar muestra “Dynamic Form” y “Signed in as: Rafa Tárrega”.
- [ ] El contador empieza en “Step 1 of 3”.
- [ ] “Next Step” avanza 1 → 2 → 3 y **se detiene** en 3.
- [ ] “Before Step” retrocede 3 → 2 → 1 y **se detiene** en 1.
- [ ] “Before Step” no se ve en el Paso 1; “Next Step” no se ve en el Paso 3.
- [ ] Paso 1: se ven las 3 tarjetas (Tomato, Blueberries, Banana).
- [ ] Paso 1: al hacer clic en una tarjeta se marca como seleccionada y solo una queda activa.
- [ ] Paso 2: el selector múltiple permite elegir y quitar varias aficiones y buscar por texto.
- [ ] Paso 2: el campo de texto acepta entrada.
- [ ] Paso 2: al ir al Paso 3 y volver, la selección de aficiones y el texto siguen ahí.
- [ ] Paso 3: el `textarea` de comentarios acepta texto.
- [ ] No aparecen errores de JavaScript durante el recorrido.

### Prioridad media

- [ ] La sección Services muestra 3 tarjetas con sus títulos y enlaces.
- [ ] Las imágenes de las tarjetas cargan correctamente (sin imágenes rotas).
- [ ] “Start to create” hace scroll al formulario.
- [ ] El enlace “Rafa Tárrega” abre en una pestaña nueva.
- [ ] La maquetación es usable en viewport móvil (sin desbordamiento horizontal).

### Prioridad baja (accesibilidad / calidad)

- [ ] Los campos del formulario son accesibles por teclado.
- [ ] Las imágenes tienen texto alternativo.
- [ ] La jerarquía de encabezados es coherente (`h1`, `h2`, `h4`…).

## 7. Fuera de alcance / limitaciones conocidas

No reportar como fallo:

- No hay backend, envío real ni validación de formulario.
- “Get in touch”, “View result” y los enlaces `#!` no realizan acciones reales (solo `console.log` o navegación nula).
- La selección de fruta del Paso 1 **no se restaura** al volver al paso (solo se guarda en `localStorage`, no se lee al montar).
- El comentario del Paso 3 no se persiste.
- El texto “Lear all about this great CMS” y “bobbies” contienen erratas intencionales del contenido de ejemplo.

## 8. Datos de prueba sugeridos

| Campo | Valor |
| --- | --- |
| Fruta | Blueberries |
| Aficiones | Football ⚽, Photography 📷, Swim 🥽 |
| Texto adicional | Karate |
| Comentario | “Prueba de TestSprite” |
| Viewport móvil | 390 × 844 |

## 9. Criterios de aceptación globales

- El recorrido de los 3 pasos se completa sin errores.
- Los límites de navegación (1 y 3) se respetan.
- El Paso 2 conserva sus datos al ir y volver.
- No hay errores en consola ni peticiones fallidas (404/500) durante las pruebas.
