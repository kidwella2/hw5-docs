# Todo App - JavaScript Version

## Overview
This is a todo app built with plain modern JavaScript (ES6+). There is no build step: just open `index.html` in a browser.

## High-Level Features Demonstrated

### 1. Arrow Functions
```javascript
const addTodo = () => { ... };
```

### 2. DOM Manipulation
```javascript
const span = document.createElement('span');
span.textContent = todo.text;
```

### 3. Object Shorthand
```javascript
const newTodo = { text, completed: false, id: Date.now() };
```

### 4. Spread Operator
```javascript
todos = [...todos, newTodo];
```

### 5. Array Methods (Functional Programming)
```javascript
todos = todos.map((todo, i) => i === index ? { ...todo, completed: !todo.completed } : todo);
todos = todos.filter((_, i) => i !== index);
todos.forEach((todo, index) => { ... });
```

## How to Run

Open `index.html` in a web browser. No installation is needed.

From the project’s parent folder (e.g., `HW3`), run:
```powershell
Start-Process ".\javascript-todo\index.html"
```

## Screenshot
![JavaScript Todo app running](js-todo.png)

## Next Step
See `../typescript-todo` for the same app with static types.
