# Chart & Progress Test

Vue 3 (Composition API) project with a circular progress bar component and a pie chart page.

## Tech stack

- **Vue 3** (Composition API)
- **Vite**
- **Vue Router**
- **Chart.js** + **vue-chartjs** (pie chart)
- **@lk77/vue3-color** (color picker)

## Project structure

```
src/
├── components/
│   └── CircularProgress.vue   # Circular progress bar (Canvas)
├── views/
│   ├── ProgressDemo.vue       # Progress bar demo page
│   └── ChartPage.vue          # Pie chart + sector form
├── router/
│   └── index.js
├── assets/
│   └── main.css
├── App.vue
└── main.js
```

## Features

### 1. Circular progress bar

- Rendered with **Canvas**
- **States:** in progress (blue), success (green), warning (amber), error (red)
- **Center:** percentage for in progress; checkmark / exclamation / cross icons for success / warning / error
- Smooth value animation
- Demo block with status dropdown and value slider

### 2. Pie chart page

- **Chart.js** pie chart
- **Left panel:** list of sectors (name, %, color) with edit and delete
- **Add sector:** modal with name, value, color (Sketch color picker + HEX)
- **Edit:** same modal, pre-filled
- **Delete:** confirmation modal

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

- **/** — Progress bar demo  
- **/chart** — Pie chart

## Build

```bash
npm run build
npm run preview
```
