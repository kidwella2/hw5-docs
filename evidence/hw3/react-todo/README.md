# Todo App - React + TypeScript Version

## Overview
This is a todo app built with React and TypeScript, demonstrating component-based architecture and modern React patterns.

## High-Level Features Demonstrated

### 1. React Functional Components
```typescript
const App: React.FC = () => { ... }
```

### 2. React Hooks (useState)
```typescript
const [todos, setTodos] = useState<Todo[]>([]);
```

### 3. Component Composition
```typescript
<TodoInput onAdd={addTodo} />
<TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
```

### 4. Props and Props Interface
```typescript
interface TodoInputProps {
  onAdd: (text: string) => void;
}
```

### 5. Controlled Components
```typescript
<input value={text} onChange={handleChange} />
```

### 6. List Rendering with Keys
```typescript
{todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)}
```

### 7. Conditional Rendering
```typescript
{todos.length === 0 && <li>No tasks yet!</li>}
```

### 8. Clear Completed
The app removes completed todos and leaves incomplete todos unchanged.

## Project Structure
```
react-todo/
├── App.tsx              # Main app component
├── App.css              # Styles
├── main.tsx             # Entry point
├── index.html           # HTML template
└── components/
    ├── TodoInput.tsx    # Input component
    ├── TodoList.tsx     # List component
    └── TodoItem.tsx     # Item component
```

## How to Run

From the HW3 folder:

1. Change to the project folder:
   ```powershell
   cd .\react-todo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open `http://localhost:5173` in a browser.

## Build for Production
```bash
npm run build
```

## Screenshot

![React Todo app running](react-todo.png)
