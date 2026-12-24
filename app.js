const STORAGE_KEY = 'tasks';

const form = document.querySelector('#add-form');
const input = document.querySelector('#new-task');
const list = document.querySelector('#list');
const filters = document.querySelector('#filters');
const count = document.querySelector('#count');
const empty = document.querySelector('#empty');

let tasks = loadTasks();
let filter = 'all';
let editingId = null;

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Storage is full or blocked: the app still works until the page is closed.
  }
}

function update() {
  saveTasks();
  render();
}

// Creates an element. textContent is used so task text is never run as HTML.
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function renderTask(task) {
  const item = el('li', { className: task.done ? 'done' : '' });

  if (task.id === editingId) {
    const field = el('input', { value: task.title, maxLength: 200, ariaLabel: 'Edit task' });
    const editForm = el('form', { className: 'title' }, field,
      el('button', { className: 'primary', textContent: 'Save' }),
      el('button', { type: 'button', textContent: 'Cancel', onclick: stopEditing }));
    editForm.onsubmit = (event) => {
      event.preventDefault();
      const title = field.value.trim();
      if (!title) return;
      task.title = title;
      editingId = null;
      update();
    };
    field.onkeydown = (event) => { if (event.key === 'Escape') stopEditing(); };
    item.append(editForm);
    return item;
  }

  const checkbox = el('input', { type: 'checkbox', checked: task.done, ariaLabel: `Complete: ${task.title}` });
  checkbox.onchange = () => { task.done = checkbox.checked; update(); };

  item.append(
    checkbox,
    el('div', { className: 'title' }, el('span', { textContent: task.title })),
    el('button', { textContent: 'Edit', onclick: () => startEditing(task.id) }),
    el('button', { textContent: 'Delete', onclick: () => deleteTask(task.id) }),
  );
  return item;
}

function render() {
  const visible = tasks.filter((task) =>
    filter === 'all' || (filter === 'completed') === task.done);

  list.replaceChildren(...visible.map(renderTask));

  const left = tasks.filter((task) => !task.done).length;
  count.textContent = `${left} ${left === 1 ? 'task' : 'tasks'} left`;
  empty.textContent = visible.length ? '' :
    tasks.length ? `No ${filter} tasks.` : 'No tasks yet. Add your first one above.';

  for (const button of filters.children) {
    button.setAttribute('aria-pressed', button.dataset.filter === filter);
  }
}

function startEditing(id) {
  editingId = id;
  render();
  list.querySelector('form input')?.focus();
}

function stopEditing() {
  editingId = null;
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  update();
}

form.onsubmit = (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  tasks.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2), title, done: false });
  input.value = '';
  if (filter === 'completed') filter = 'all';
  update();
};

filters.onclick = (event) => {
  const selected = event.target.dataset.filter;
  if (!selected) return;
  filter = selected;
  render();
};

render();
