# Module 27: Guided JavaScript Capstone Projects

Welcome to the Capstone Projects module! Building real, interactive projects is the definitive way to cement your understanding of JavaScript fundamentals, DOM manipulation, asynchronous network requests, browser storage, and application state management.

---

## 🚀 Projects Roadmap & Directory Index

| # | Project Name | Directory | Primary Skills Practiced | Difficulty |
|:---:|:---|:---|:---|:---:|
| **01** | [Interactive Calculator](./01.Calculator/) | `01.Calculator/` | Arithmetic, operator precedence, display state, keyboard events | Beginner |
| **02** | [Todo Application](./02.Todo_App/) | `02.Todo_App/` | DOM CRUD, `localStorage` persistence, status filtering | Beginner |
| **03** | [Interactive Quiz App](./03.Quiz_App/) | `03.Quiz_App/` | Array manipulation, timers (`setInterval`), state scoring | Beginner |
| **04** | [Weather Application](./04.Weather_App/) | `04.Weather_App/` | Fetch API, Async/Await, Geo coordinates, JSON parsing | Intermediate |
| **05** | [Expense Tracker](./05.Expense_Tracker/) | `05.Expense_Tracker/` | Array `reduce`, dynamic balance calculations, transaction history | Intermediate |
| **06** | [Notes Application](./06.Notes_App/) | `06.Notes_App/` | Markdown preview, search filtering, pinning, debounce auto-save | Intermediate |
| **07** | [Shopping Cart](./07.Shopping_Cart/) | `07.Shopping_Cart/` | State management, price tallying, quantity adjustments | Intermediate |
| **08** | [Full CRUD Application](./08.CRUD_Application/) | `08.CRUD_Application/` | REST API (GET/POST/PUT/DELETE), modals, form validation | Advanced |
| **09** | [API-Based Dashboard](./09.API_Based_Dashboard/) | `09.API_Based_Dashboard/` | Multi-endpoint `Promise.all`, data visualization, loading states | Advanced |
| **10** | [Modular E-commerce Store](./10.Ecommerce_Store/) | `10.Ecommerce_Store/` | ES Modules, filtering by category, search debounce, checkout modal | Advanced |

---

## Detailed Project Briefs & Requirements

### 1. Interactive Calculator
- **Objective**: Build a clean, desktop/mobile responsive calculator.
- **Features**:
  - Add, Subtract, Multiply, Divide, and Decimal point support.
  - Display current operand and running calculation history.
  - Clear (`C`) and Backspace (`⌫`) controls.
  - Keyboard event listeners (`0-9`, `+`, `-`, `*`, `/`, `Enter`, `Escape`).

### 2. Todo Application with LocalStorage
- **Objective**: Create a persistent task manager.
- **Features**:
  - Add new tasks with title.
  - Mark tasks as completed (strikethrough styling).
  - Delete individual tasks and "Clear Completed".
  - Filter by "All", "Active", and "Completed".
  - Persist entire todo state in `localStorage` so refreshing never loses data.

### 3. Quiz App
- **Objective**: A timed quiz test with multiple choice questions.
- **Features**:
  - 15-second countdown timer per question.
  - Progress bar tracking quiz completion.
  - Instant visual feedback (Green for correct, Red for incorrect).
  - Final score report card with retry button.

### 4. Weather App
- **Objective**: Real-time weather lookup using OpenWeatherMap or WeatherAPI.
- **Features**:
  - Search by city name with automatic debounce.
  - Display temperature (°C/°F toggle), humidity, wind speed, and weather condition icon.
  - Geolocation API support to fetch user's local weather automatically.
  - Graceful error handling for city not found or offline status.

### 5. Expense Tracker
- **Objective**: Personal finance dashboard.
- **Features**:
  - Track Income vs Expense transactions.
  - Real-time auto-updating balance, total income, and total expenses.
  - Transaction history list with delete capability.
  - Categorization (Food, Rent, Salary, Entertainment).

### 6. Notes App
- **Objective**: Sticky notes & document editor.
- **Features**:
  - Create, edit, and delete notes.
  - Search bar to instantly filter notes by keyword.
  - Color tagging / category labels.
  - Auto-saving on keystroke using a 500ms debounce.

### 7. Shopping Cart
- **Objective**: Interactive product catalog and checkout cart.
- **Features**:
  - Render dynamic list of products from a data array.
  - "Add to Cart" with quantity increments/decrements.
  - Real-time subtotal, tax (GST), discount coupon codes, and grand total.
  - Badge counter updating live on navigation bar.

### 8. Full CRUD Application
- **Objective**: Connect a web UI to a mock REST backend (e.g. MockAPI or JSON Server).
- **Features**:
  - View all records in a responsive data table.
  - Add record via modal form.
  - Edit record in-place or via modal.
  - Delete record with confirmation dialog.
  - Loading spinner overlay during asynchronous network requests.

### 9. Real-Time API Dashboard
- **Objective**: Multi-service monitoring board.
- **Features**:
  - Aggregate data concurrently using `Promise.allSettled()`.
  - Display system status, crypto prices, and currency conversion rates.
  - Auto-refresh polling every 30 seconds with countdown timer.

### 10. Modular E-commerce Mini-Store
- **Objective**: Production-grade modular web app written with native ES Modules.
- **Features**:
  - Modular directory structure: `services/`, `components/`, `state/`, `utils/`.
  - Product filtering by category and sorting by price (low to high / high to low).
  - Centralized global cart state.
  - Modal checkout process with complete form validation.
