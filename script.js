const form = document.getElementById("todo-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");

const STORAGE_KEY = "simple-todo-tasks";
let tasks = [];

function updateEmptyState() {
  const hasItems = list.children.length > 0;
  emptyState.style.display = hasItems ? "none" : "block";
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function removeTask(id, item) {
  tasks = tasks.filter((task) => task.id !== id);
  list.removeChild(item);
  saveTasks();
  updateEmptyState();
}

function renderTask(task) {
  const item = document.createElement("li");
  item.dataset.id = task.id;

  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = task.text;

  const del = document.createElement("button");
  del.type = "button";
  del.className = "delete";
  del.textContent = "完了！";
  del.addEventListener("click", () => removeTask(task.id, item));

  item.appendChild(span);
  item.appendChild(del);
  list.appendChild(item);
}

function addTask(text) {
  const id = window.crypto?.randomUUID
    ? window.crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const task = { id, text };
  tasks.push(task);
  saveTasks();
  renderTask(task);
  updateEmptyState();
}

function loadTasks() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    tasks = stored ? JSON.parse(stored) : [];
    tasks.forEach(renderTask);
  } catch (error) {
    console.error("タスクの読み込みに失敗しました", error);
    tasks = [];
    localStorage.removeItem(STORAGE_KEY);
  }
  updateEmptyState();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) return;
  addTask(value);
  input.value = "";
  input.focus();
});

loadTasks();
