# Kanban Task Management App

A complete Kanban board built with React (Vite), Tailwind CSS, JavaScript, `@dnd-kit`, and LocalStorage.

## Screenshots

Add these files to `assets/screenshots/`:

- `kanban-light.png`
- `kanban-dark.png`
- `kanban-mobile.png`

Then they will show automatically here:

![Kanban Board Light](assets/screenshots/kanban-light.png)
![Kanban Board Dark](assets/screenshots/kanban-dark.png)
![Kanban Board Mobile](assets/screenshots/kanban-mobile.png)

## Features

- Three columns: Todo, In Progress, Done
- Create tasks with title, description, and priority
- Card-based task UI with edit/delete modal
- Drag-and-drop across columns with smooth motion
- LocalStorage persistence for tasks and theme
- Dark mode toggle
- Responsive layout (stacks on mobile)

## Project Structure

```text
kanban-board/
|-- public/
|-- src/
|   |-- components/
|   |   |-- BoardColumn.jsx
|   |   |-- NewTaskForm.jsx
|   |   |-- TaskCard.jsx
|   |   |-- TaskModal.jsx
|   |   `-- ThemeToggle.jsx
|   |-- constants/
|   |   `-- kanban.js
|   |-- utils/
|   |   `-- storage.js
|   |-- App.jsx
|   |-- index.css
|   `-- main.jsx
|-- index.html
|-- package.json
|-- postcss.config.js
|-- tailwind.config.js
`-- vite.config.js
```

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Build production bundle:

```bash
npm run build
```

4. Preview production build locally:

```bash
npm run preview
```

## Tailwind Setup

Tailwind is configured with:

- `tailwind.config.js` for content scanning and dark mode class strategy
- `postcss.config.js` with `tailwindcss` + `autoprefixer`
- `src/index.css` using `@tailwind base/components/utilities`

## LocalStorage Logic

- `src/utils/storage.js` handles reading/writing tasks and theme
- `App.jsx` persists tasks in `useEffect` whenever state changes
- On app load, tasks/theme are hydrated from LocalStorage

## Drag-and-Drop Implementation

- `@dnd-kit/core` provides `DndContext`, sensors, and overlay
- `@dnd-kit/sortable` handles card sorting per column
- `TaskCard` uses `useSortable`; `BoardColumn` uses `SortableContext`
- `App.jsx` updates task `status` and `position` on drop

## Deploy on Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com) and import the repository.
3. Framework preset: `Vite` (auto-detected).
4. Build command: `npm run build`
5. Output directory: `dist`
6. Click Deploy.

After deployment, every push to the main branch triggers a new production build.
