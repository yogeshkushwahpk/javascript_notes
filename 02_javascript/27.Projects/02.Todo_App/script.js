// State Management
const STORAGE_KEY = "modern_todos_data";
let todos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let currentFilter = "all";

// DOM Elements
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const itemsLeft = document.getElementById("items-left");
const filterButtons = document.querySelectorAll(".filter-btn");
const clearCompletedBtn = document.getElementById("clear-completed");

// Save to LocalStorage
function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  render();
}

// Add New Todo
function addTodo(title) {
  const newTodo = {
    id: Date.now().toString(),
    title: title.trim(),
    completed: false
  };
  todos.unshift(newTodo);
  saveTodos();
}

// Toggle Complete
function toggleTodo(id) {
  todos = todos.map(todo => {
    if (todo.id === id) {
      return { ...todo, completed: !todo.completed };
    }
    return todo;
  });
  saveTodos();
}

// Delete Single Todo
function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  saveTodos();
}

// Clear Completed Todos
function clearCompleted() {
  todos = todos.filter(todo => !todo.completed);
  saveTodos();
}

// Render UI based on Filter and State
function render() {
  todoList.innerHTML = "";

  const filteredTodos = todos.filter(todo => {
    if (currentFilter === "active") return !todo.completed;
    if (currentFilter === "completed") return todo.completed;
    return true;
  });

  if (filteredTodos.length === 0) {
    const emptyMsg = document.createElement("li");
    emptyMsg.style.textAlign = "center";
    emptyMsg.style.padding = "24px 0";
    emptyMsg.style.color = "#64748b";
    emptyMsg.textContent = "No tasks found here.";
    todoList.appendChild(emptyMsg);
  } else {
    filteredTodos.forEach(todo => {
      const li = document.createElement("li");
      li.className = `todo-item ${todo.completed ? "completed" : ""}`;
      li.dataset.id = todo.id;

      li.innerHTML = `
        <div class="item-left">
          <input 
            type="checkbox" 
            class="todo-checkbox" 
            ${todo.completed ? "checked" : ""}
          />
          <span class="todo-text">${escapeHTML(todo.title)}</span>
        </div>
        <button class="delete-btn" aria-label="Delete task">✕</button>
      `;

      todoList.appendChild(li);
    });
  }

  // Update counter
  const activeCount = todos.filter(t => !t.completed).length;
  itemsLeft.textContent = `${activeCount} ${activeCount === 1 ? "task" : "tasks"} left`;
}

// XSS Prevention Utility
function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}

// Form Submit Listener
todoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = todoInput.value;
  if (text.trim()) {
    addTodo(text);
    todoInput.value = "";
  }
});

// Event Delegation for Checkbox & Delete inside List
todoList.addEventListener("click", (e) => {
  const item = e.target.closest(".todo-item");
  if (!item) return;
  const id = item.dataset.id;

  if (e.target.classList.contains("todo-checkbox")) {
    toggleTodo(id);
  }

  if (e.target.classList.contains("delete-btn")) {
    deleteTodo(id);
  }
});

// Filters Switching
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    render();
  });
});

// Clear Completed Listener
clearCompletedBtn.addEventListener("click", clearCompleted);

// Initial Render
render();
