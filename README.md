# Encuesta de la clase

**Encuesta de la clase — Laboratorio 1, Programación Integrativa de Componentes Web (ESPE), Unidad 2: React.**

Autor: Jeremy Vilaña

Interfaz de la Encuesta de la clase hecha con React y Vite: tres pantallas apiladas, un componente por archivo, datos que llegan solo por props y formularios accesibles.

![Pantalla de Preguntas con la consola abierta](docs/captura.png)

## Requisitos

- Node 22 LTS
- npm 10 o superior

## Cómo ejecutarlo

```bash
git clone https://github.com/jeremyvilana-sys/encuesta.git
cd encuesta
npm install
npm run dev
```

Abre la URL que muestra Vite (normalmente http://localhost:5173). Para generar el build: `npm run build`.

## Pantallas

`App.jsx` apila tres pantallas, cada una dentro de un `<Panel>`:

1. **Registro**: formulario con nombre, correo y carrera.
2. **Preguntas**: las tres preguntas de `src/data/questions.js`. Dos son de opción única (radios) y una es de texto libre.
3. **Administración**: formulario para agregar una pregunta (texto, tipo, opciones, obligatoria) con el botón «Agregar pregunta».

> **Todavía no tienen estado.** Los formularios se ven pero no guardan nada: no hay `useState`, eventos ni rutas. Eso llega en el Laboratorio 2, sobre este mismo repositorio.

## Componentes

Hay 8 componentes en `src/components/`, uno por archivo y con `export default`.

| Componente | Recibe | Qué muestra |
|---|---|---|
| `Header` | — | `<header>` con el título de la app |
| `Footer` | — | `<footer>` con el pie de la app |
| `Panel` | `id`, `title`, `children` | `<section>` con su `<h2>` y el contenido que le pasen |
| `RegisterForm` | — | Nombre, correo y carrera, cada uno con `label` + `htmlFor` |
| `QuestionCard` | `question`, `number`, `total`, `children` | `<fieldset>` con `<legend>` y «Pregunta X de Y» |
| `ChoiceOption` | `questionId`, `option` | Un radio con su texto |
| `TextAnswer` | `questionId` | Un `<textarea>` con nombre accesible |
| `AdminQuestionForm` | — | Formulario para agregar una pregunta, con el botón «Agregar pregunta» |

## Estructura

```
src/
├── main.jsx
├── App.jsx                     # compone las 3 pantallas
├── index.css
├── components/                 # un componente por archivo, en PascalCase
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── Panel.jsx
│   ├── RegisterForm.jsx
│   ├── QuestionCard.jsx
│   ├── ChoiceOption.jsx
│   ├── TextAnswer.jsx
│   └── AdminQuestionForm.jsx
├── data/
│   └── questions.js            # preguntas de prueba (kit oficial)
└── utils/
    └── formatProgress.js       # función pura: "Pregunta X de Y"
```

- `components/`: la interfaz. Reciben todo por props.
- `data/`: los datos de la encuesta. Solo `App.jsx` los importa.
- `utils/`: funciones auxiliares sin efectos secundarios.

## Accesibilidad

- **`label` + `htmlFor`**: cada campo tiene una etiqueta enlazada a su `id` único. Al hacer clic en la etiqueta, el cursor va al campo, y el lector de pantalla lo anuncia con ese nombre.
- **`fieldset` + `legend`**: cada pregunta es un `fieldset` y su texto es el `legend`, así las opciones se anuncian dentro de su pregunta.
- **`aria-describedby`**: el progreso («Pregunta 1 de 3») está enlazado al `fieldset` de su pregunta, y el texto de ayuda del correo está enlazado a ese campo. El mismo patrón se usa en la ayuda del campo «Opciones» de Administración.
- **Landmarks**: `header`, `main`, `section` (con `aria-labelledby` hacia su `h2`) y `footer`.

**Cómo verificarlo en DevTools → Accessibility:**

1. Abre la app y pulsa F12.
2. En **Elements**, abre la pestaña **Accessibility**.
3. Selecciona un `<input>`, `<select>` o `<textarea>`: su **Name** debe ser el texto de su etiqueta.
4. Selecciona un `<fieldset>`: su **Name** es el texto de la pregunta y su **Description** es «Pregunta X de 3».

## Decisiones

- **`QuestionCard` recibe las opciones como `children`.** Así no necesita saber si la pregunta es de radios o de texto: solo dibuja el marco, la pregunta y el progreso, y muestra lo que le pasen. Se puede reutilizar con cualquier tipo de respuesta sin cambiarlo.
- **Ningún componente importa `questions`.** Los datos entran solo por props desde `App.jsx`. Así cada componente se entiende y se prueba por sí solo, y mañana los datos pueden venir de un servidor sin tocar los componentes.
- **`formatProgress` es una función pura.** Con los mismos `number` y `total` devuelve siempre el mismo texto y no modifica nada fuera de ella. Es fácil de probar y de reutilizar, y mantiene la lógica de formato fuera del JSX.

## Declaración de uso de IA

Usé Claude (Anthropic) como asistente para generar y revisar el código de este laboratorio. Revisé el resultado y entiendo cada componente: qué props recibe, cómo se compone con `children` y por qué cada campo tiene su etiqueta y nombre accesible.
