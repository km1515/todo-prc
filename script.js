const form = document.getElementById("todo-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");

function updateEmptyState() {
  const hasItems = list.children.length > 0;
  emptyState.style.display = hasItems ? "none" : "block";
}

function addTask(text) {
  const item = document.createElement("li");
  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = text;

  const del = document.createElement("button");
  del.type = "button";
  del.className = "delete";
  del.textContent = "完了！";
  del.addEventListener("click", () => {
    list.removeChild(item);
    updateEmptyState();
  });

  item.appendChild(span);
  item.appendChild(del);
  list.appendChild(item);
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

updateEmptyState();
