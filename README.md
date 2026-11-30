# Encuesta de la clase

Laboratorio 1 de *Programación Integrativa de Componentes Web* (Unidad 2: React).

Interfaz de la **Encuesta de la clase** con tres pantallas apiladas: Registro, Preguntas y Administración. Todavía no tiene estado, rutas ni eventos: los formularios se ven pero no guardan nada. El foco está en componentes, props, `children` y accesibilidad (`label` + `htmlFor`, `fieldset` + `legend`, `aria-describedby`).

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

## Estructura de carpetas

```
encuesta/
├── index.html
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx                     # compone las 3 pantallas, cada una dentro de un Panel
    ├── index.css
    ├── data/
    │   └── questions.js            # preguntas de prueba (kit oficial)
    ├── utils/
    │   └── formatProgress.js       # función pura: "Pregunta X de Y"
    └── components/
        ├── Header.jsx              # sin props
        ├── Footer.jsx              # sin props
        ├── Panel.jsx               # id, title, children
        ├── RegisterForm.jsx        # sin props
        ├── QuestionCard.jsx        # question, number, total, children
        ├── ChoiceOption.jsx        # questionId, option
        ├── TextAnswer.jsx          # questionId
        └── AdminQuestionForm.jsx   # sin props
```

Los componentes no importan `questions`: los datos llegan solo por props desde `App.jsx`.

## Declaración de uso de IA

Usé Claude (Anthropic) como asistente para generar y revisar el código de este laboratorio. Revisé el resultado y entiendo cada componente: qué props recibe, cómo se compone con `children` y por qué cada campo tiene su etiqueta y nombre accesible.
