# Task Manager

A small web app for keeping track of tasks.

## Features
- Add, edit and delete tasks
- Mark tasks as complete
- Filter by all, active or completed
- Tasks are saved in the browser, so they survive a page refresh
- Works on mobile and desktop

## Tech stack
HTML, CSS and vanilla JavaScript. Data is stored with `localStorage`. No dependencies or build step.

## How to run
1. Clone the repository: `git clone https://github.com/Bhavanish-Mantri/task-manager.git`
2. Open the project folder.
3. Open `index.html` in a browser.

## Project structure
- `index.html`: page layout
- `style.css`: styling
- `app.js`: app logic

## Design decisions
- A single `tasks` array is the source of truth. Each change saves it and redraws the list.
- Task text is inserted with `textContent`, which prevents HTML injection.
- Plain JavaScript keeps a project of this size easy to read and run.

## Possible improvements
Due dates, undo for delete, automated tests and a backend to sync across devices.
