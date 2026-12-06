# Todo App - TypeScript Version

## Overview
This is a todo app built with TypeScript, adding static type checking to JavaScript.

## High-Level Features Demonstrated

### 1. Interface Definitions
```typescript
interface Todo {
    id: number;
    text: string;
    completed: boolean;
}
```

### 2. Type Annotations
```typescript
let todos: Todo[] = [];
const addTodo = (): void => { ... }
```

### 3. Type-Safe DOM Manipulation
```typescript
const input = document.getElementById('todoInput');
if (!(input instanceof HTMLInputElement)) {
    throw new Error('Todo input is missing or has the wrong type.');
}
```

### 4. Type-Safe Event Handling
```typescript
input.addEventListener('keydown', (e: KeyboardEvent) => { ... });
```

### 5. Type Inference
```typescript
const text = input.value.trim();               // inferred as string
todos = todos.filter((_, i) => i !== index);   // _ is Todo, i is number
```

## How to Run

From the HW3 folder, run:

1. Change to the project folder:
   ```powershell
   cd .\typescript-todo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Compile TypeScript to JavaScript:
   ```bash
   npm run build
   ```

4. Open the app in your default browser:
   ```powershell
   Start-Process ".\index.html"
   ```

## Screenshot

![TypeScript Todo app running](ts-todo.png)

## Development
To watch for changes:
```bash
npm run watch
```
