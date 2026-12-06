"use strict";
let todos = [];
const renderTodos = () => {
    const todoList = document.getElementById('todoList');
    const listActions = document.getElementById('listActions');
    if (!(todoList instanceof HTMLUListElement) || !(listActions instanceof HTMLDivElement)) {
        throw new Error('Todo list or list actions element is missing or has the wrong type.');
    }
    todoList.innerHTML = '';
    todos.forEach((todo, index) => {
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
    listActions.hidden = !todos.some((todo) => todo.completed);
};
const addTodo = () => {
    const input = document.getElementById('todoInput');
    if (!(input instanceof HTMLInputElement)) {
        throw new Error('Todo input is missing or has the wrong type.');
    }
    const text = input.value.trim();
    if (text === '') {
        alert('Please enter a task!');
        return;
    }
    const newTodo = {
        id: Date.now(),
        text,
        completed: false
    };
    todos = [...todos, newTodo];
    input.value = '';
    renderTodos();
};
const toggleTodo = (index) => {
    todos = todos.map((todo, i) => i === index ? Object.assign(Object.assign({}, todo), { completed: !todo.completed }) : todo);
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
    if (!(addButton instanceof HTMLButtonElement) || !(input instanceof HTMLInputElement) ||
        !(clearCompletedButton instanceof HTMLButtonElement)) {
        throw new Error('Todo controls are missing or have the wrong type.');
    }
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
