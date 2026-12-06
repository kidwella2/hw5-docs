let todos = [];

const renderTodos = () => {
    const todoList = document.getElementById('todoList');
    const listActions = document.getElementById('listActions');
    todoList.innerHTML = '';
    
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = todo.completed ? 'completed' : '';
        
        const span = document.createElement('span');
        span.textContent = todo.text;
        span.addEventListener('click', () => toggleTodo(index));

        const deleteButton = document.createElement('button');
        deleteButton.className = 'delete-btn';
        deleteButton.textContent = 'Delete';
        deleteButton.addEventListener('click', () => deleteTodo(index));
        
        li.appendChild(span);
        li.appendChild(deleteButton);
        todoList.appendChild(li);
    });

    // Show the bulk action only when there is a completed todo to clear.
    listActions.hidden = !todos.some((todo) => todo.completed);
};

const addTodo = () => {
    const input = document.getElementById('todoInput');
    const text = input.value.trim();
    
    if (text === '') {
        alert('Please enter a task!');
        return;
    }
    
    const newTodo = { text, completed: false, id: Date.now() };
    
    todos = [...todos, newTodo];
    
    input.value = '';
    renderTodos();
};

const toggleTodo = (index) => {
    todos = todos.map((todo, i) =>
        i === index ? { ...todo, completed: !todo.completed } : todo
    );
    renderTodos();
};

const deleteTodo = (index) => {
    todos = todos.filter((_, i) => i !== index);
    renderTodos();
};

const clearCompletedTodos = () => {
    todos = todos.filter((todo) => !todo.completed);
    renderTodos();
};

const initializeApp = () => {
    const addButton = document.getElementById('addButton');
    const input = document.getElementById('todoInput');
    const clearCompletedButton = document.getElementById('clearCompletedButton');
    
    addButton.addEventListener('click', addTodo);
    clearCompletedButton.addEventListener('click', clearCompletedTodos);
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    });
    
    renderTodos();
};

document.addEventListener('DOMContentLoaded', initializeApp);
