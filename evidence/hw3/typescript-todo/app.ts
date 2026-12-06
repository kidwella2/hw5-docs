interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

let todos: Todo[] = [];

const renderTodos = (): void => {
    const todoList = document.getElementById('todoList');
    const listActions = document.getElementById('listActions');
    if (!(todoList instanceof HTMLUListElement) || !(listActions instanceof HTMLDivElement)) {
        throw new Error('Todo list or list actions element is missing or has the wrong type.');
    }
    todoList.innerHTML = '';
    
    todos.forEach((todo: Todo, index: number) => {
        const li = document.createElement('li');
        li.className = todo.completed ? 'completed' : '';
        
        const span = document.createElement('span');
        span.textContent = todo.text;
        span.addEventListener('click', () => toggleTodo(index));
        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.dataset.index = String(index);
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', () => deleteTodo(index));

        li.appendChild(span);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    });

    // Show the bulk action only when there is a completed todo to clear.
    listActions.hidden = !todos.some((todo: Todo) => todo.completed);
};

const addTodo = (): void => {
    const input = document.getElementById('todoInput');
    if (!(input instanceof HTMLInputElement)) {
        throw new Error('Todo input is missing or has the wrong type.');
    }
    const text = input.value.trim();
    
    if (text === '') {
        alert('Please enter a task!');
        return;
    }
    
    const newTodo: Todo = {
        id: Date.now(),
        text,
        completed: false
    };
    
    todos = [...todos, newTodo];
    
    input.value = '';
    renderTodos();
};

const toggleTodo = (index: number): void => {
    todos = todos.map((todo, i) =>
        i === index ? { ...todo, completed: !todo.completed } : todo
    );
    renderTodos();
};

const deleteTodo = (index: number): void => {
    todos = todos.filter((_, i) => i !== index);
    renderTodos();
};

const clearCompletedTodos = (): void => {
    todos = todos.filter((todo: Todo) => !todo.completed);
    renderTodos();
};

const initializeApp = (): void => {
    const addButton = document.getElementById('addButton');
    const input = document.getElementById('todoInput');
    const clearCompletedButton = document.getElementById('clearCompletedButton');
    if (!(addButton instanceof HTMLButtonElement) || !(input instanceof HTMLInputElement) ||
        !(clearCompletedButton instanceof HTMLButtonElement)) {
        throw new Error('Todo controls are missing or have the wrong type.');
    }
    
    addButton.addEventListener('click', addTodo);
    clearCompletedButton.addEventListener('click', clearCompletedTodos);
    input.addEventListener('keydown', (e: KeyboardEvent) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    });
    
    renderTodos();
};

document.addEventListener('DOMContentLoaded', initializeApp);
