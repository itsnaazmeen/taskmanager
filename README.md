# Task Manager

React + Vite + Tailwind CSS. Tasks are saved in your browser's localStorage.

![Task board](screenshot.png)

Drag cards between columns with a mouse.

## Run
Needs Node.js 20.19+ or 22.12+.

    npm install
    npm run dev

Open the address shown (usually http://localhost:5173).

## Test
    npm test

## Build
    npm run build
    npm run preview

## Files
- src/App.jsx: layout, search, filters, sort, remaining count
- src/hooks/useTasks.js: add, edit, delete, complete, save
- src/components/: Sidebar, TaskCard, TaskModal, RightPanel, Pages (sidebar screens)
