// API URL configuration
// In Docker, nginx proxies /api to backend, so relative URLs work
// For local development without Docker, set this to 'http://localhost:3000'
const API_URL = (() => {
    // Check if we're likely in Docker (nginx proxy) or need direct backend URL
    const hostname = window.location.hostname;
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
        // Local development - use direct backend URL if not proxied
        // For Docker Compose, nginx will proxy, so relative works
        // Change to 'http://localhost:3000' if running frontend separately
        return window.location.origin; // Use proxy in Docker, change for local dev
    }
    return window.location.origin; // Use relative URLs when proxied
})();

// DOM Elements
const todoForm = document.getElementById('todoForm');
const titleInput = document.getElementById('titleInput');
const descriptionInput = document.getElementById('descriptionInput');
const todosList = document.getElementById('todosList');

// Fetch all todos
async function fetchTodos() {
    try {
        const response = await fetch(`${API_URL}/api/todos`);
        if (!response.ok) {
            throw new Error('Failed to fetch todos');
        }
        const todos = await response.json();
        displayTodos(todos);
    } catch (error) {
        console.error('Error fetching todos:', error);
        todosList.innerHTML = '<p class="error">Failed to load todos. Make sure the backend is running.</p>';
    }
}

// Display todos
function displayTodos(todos) {
    if (todos.length === 0) {
        todosList.innerHTML = '<p class="empty">No todos yet. Add one above!</p>';
        return;
    }

    todosList.innerHTML = todos.map(todo => `
        <div class="todo-item ${todo.completed ? 'completed' : ''}">
            <div class="todo-header">
                <input 
                    type="checkbox" 
                    class="todo-checkbox" 
                    ${todo.completed ? 'checked' : ''}
                    onchange="toggleTodo(${todo.id}, this.checked)"
                >
                <span class="todo-title">${escapeHtml(todo.title)}</span>
            </div>
            ${todo.description ? `<p class="todo-description">${escapeHtml(todo.description)}</p>` : ''}
            <div class="todo-actions">
                <button class="btn-delete" onclick="deleteTodo(${todo.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

// Add new todo
todoForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const title = titleInput.value.trim();
    const description = descriptionInput.value.trim();
    
    if (!title) {
        alert('Please enter a todo title');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/api/todos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title, description: description || null }),
        });
        
        if (!response.ok) {
            throw new Error('Failed to create todo');
        }
        
        titleInput.value = '';
        descriptionInput.value = '';
        fetchTodos();
    } catch (error) {
        console.error('Error creating todo:', error);
        alert('Failed to create todo. Please try again.');
    }
});

// Toggle todo completion
async function toggleTodo(id, completed) {
    try {
        const response = await fetch(`${API_URL}/api/todos/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ completed }),
        });
        
        if (!response.ok) {
            throw new Error('Failed to update todo');
        }
        
        fetchTodos();
    } catch (error) {
        console.error('Error updating todo:', error);
        alert('Failed to update todo. Please try again.');
    }
}

// Delete todo
async function deleteTodo(id) {
    if (!confirm('Are you sure you want to delete this todo?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/api/todos/${id}`, {
            method: 'DELETE',
        });
        
        if (!response.ok) {
            throw new Error('Failed to delete todo');
        }
        
        fetchTodos();
    } catch (error) {
        console.error('Error deleting todo:', error);
        alert('Failed to delete todo. Please try again.');
    }
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Load todos on page load
fetchTodos();