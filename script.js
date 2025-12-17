let todos = [];
let currentFilter = "all";

const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const filterBtns = document.querySelectorAll(".filter-btn");
const stats = document.getElementById("stats");

// Load todos from memory on page load
loadTodos();

addBtn.addEventListener("click", addTodo);
todoInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTodo();
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTodos();
  });
});

function addTodo() {
  const text = todoInput.value.trim();
  if (text === "") return;

  const todo = {
    id: Date.now(),
    text: text,
    completed: false,
  };

  todos.push(todo);
  todoInput.value = "";
  saveTodos();
  renderTodos();
}

function toggleTodo(id) {
  const todo = todos.find((t) => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    saveTodos();
    renderTodos();
  }
}

function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  saveTodos();
  renderTodos();
}

function renderTodos() {
  const filteredTodos = todos.filter((todo) => {
    if (currentFilter === "active") return !todo.completed;
    if (currentFilter === "completed") return todo.completed;
    return true;
  });

  if (filteredTodos.length === 0) {
    todoList.innerHTML = '<div class="empty-state">No tasks to show</div>';
  } else {
    todoList.innerHTML = filteredTodos
      .map(
        (todo) => `
              <li class="todo-item ${todo.completed ? "completed" : ""}">
                  <input type="checkbox" class="checkbox" ${
                    todo.completed ? "checked" : ""
                  }
                          onchange="toggleTodo(${todo.id})">
                  <span class="todo-text">${todo.text}</span>
                  <button class="delete-btn" onclick="deleteTodo(${
                    todo.id
                  })">Delete</button>
              </li>
          `
      )
      .join("");
  }

  updateStats();
}

function updateStats() {
  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const active = total - completed;
  stats.textContent = `Total: ${total} | Active: ${active} | Completed: ${completed}`;
}

function saveTodos() {
  // Store in memory during session
  window.todosData = todos;
}

function loadTodos() {
  // Load from memory if available
  if (window.todosData) {
    todos = window.todosData;
  }
  renderTodos();
}
