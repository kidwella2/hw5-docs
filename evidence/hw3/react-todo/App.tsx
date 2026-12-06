import React, { useRef, useState } from 'react';
import './App.css';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const nextTodoId = useRef(0);

  const addTodo = (text: string): void => {
    const newTodo: Todo = {
      id: nextTodoId.current++,
      text,
      completed: false
    };
    
    setTodos(previousTodos => [...previousTodos, newTodo]);
  };

  const toggleTodo = (id: number): void => {
    setTodos(previousTodos => previousTodos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: number): void => {
    setTodos(previousTodos => previousTodos.filter(todo => todo.id !== id));
  };

  const clearCompletedTodos = (): void => {
    setTodos(previousTodos => previousTodos.filter(todo => !todo.completed));
  };

  return (
    <div className="App">
      <div className="container">
        <h1>Todo App (React + TypeScript)</h1>
        
        <TodoInput onAdd={addTodo} />
        
        <TodoList 
          todos={todos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />

        {/* Only show the bulk action when at least one todo can be cleared. */}
        {todos.some(todo => todo.completed) && (
          <div className="list-actions">
            <button type="button" onClick={clearCompletedTodos}>
              Clear Completed
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
