const API_URL = 'http://localhost:8000';
let token = localStorage.getItem('token');
let allTasks = [];

// DOM Elements
const loginSection = document.getElementById('login-section');
const dashboardSection = document.getElementById('dashboard-section');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
const logoutBtn = document.getElementById('logout-btn');
const addTaskForm = document.getElementById('add-task-form');
const taskTbody = document.getElementById('task-tbody');
const filterStatus = document.getElementById('filter-status');

// Initialize
function init() {
    if (token) {
        showDashboard();
        fetchTasks();
    } else {
        showLogin();
    }
}

// UI State
function showLogin() {
    loginSection.classList.remove('hidden');
    dashboardSection.classList.add('hidden');
}

function showDashboard() {
    loginSection.classList.add('hidden');
    dashboardSection.classList.remove('hidden');
}

// Login
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    loginError.textContent = '';
    
    try {
        const formData = new URLSearchParams();
        formData.append('username', username);
        formData.append('password', password);

        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: formData
        });

        if (!response.ok) {
            throw new Error('Invalid credentials');
        }

        const data = await response.json();
        token = data.access_token;
        localStorage.setItem('token', token);
        
        showDashboard();
        fetchTasks();
    } catch (err) {
        loginError.textContent = 'Login failed. Please try again.';
    }
});

// Logout
logoutBtn.addEventListener('click', () => {
    token = null;
    localStorage.removeItem('token');
    showLogin();
});

// Fetch Tasks
async function fetchTasks() {
    try {
        const response = await fetch(`${API_URL}/tasks`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (response.status === 401) {
            logoutBtn.click();
            return;
        }

        allTasks = await response.json();
        renderTasks();
    } catch (err) {
        console.error('Failed to fetch tasks', err);
    }
}

// Add Task
addTaskForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const title = document.getElementById('task-title').value;
    const description = document.getElementById('task-desc').value;
    const priority = document.getElementById('task-priority').value;
    const status = document.getElementById('task-status').value;

    try {
        const response = await fetch(`${API_URL}/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                title,
                description,
                priority,
                status
            })
        });

        if (response.ok) {
            addTaskForm.reset();
            fetchTasks();
        } else {
            alert('Failed to add task');
        }
    } catch (err) {
        console.error('Failed to add task', err);
    }
});

// Delete Task
async function deleteTask(id) {
    if (!confirm('Are you sure you want to delete this task?')) return;
    
    try {
        const response = await fetch(`${API_URL}/tasks/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (response.ok) {
            fetchTasks();
        }
    } catch (err) {
        console.error('Failed to delete task', err);
    }
}

// Update Task Status
async function updateTaskStatus(id, newStatus) {
    const task = allTasks.find(t => t.id === id);
    if (!task) return;

    try {
        const response = await fetch(`${API_URL}/tasks/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                ...task,
                status: newStatus
            })
        });

        if (response.ok) {
            fetchTasks();
        }
    } catch (err) {
        console.error('Failed to update task', err);
    }
}

// Filter Tasks
filterStatus.addEventListener('change', renderTasks);

// Render Tasks
function renderTasks() {
    const filterValue = filterStatus.value;
    let tasksToRender = allTasks;

    if (filterValue !== 'all') {
        tasksToRender = allTasks.filter(t => t.status === filterValue);
    }

    taskTbody.innerHTML = '';
    
    tasksToRender.forEach(task => {
        const tr = document.createElement('tr');
        tr.setAttribute('data-testid', `task-row-${task.id}`);
        
        tr.innerHTML = `
            <td>${task.id}</td>
            <td data-testid="task-title-${task.id}">${task.title}</td>
            <td data-testid="task-desc-${task.id}">${task.description || ''}</td>
            <td>
                <select class="status-update" data-testid="task-status-update-${task.id}" onchange="updateTaskStatus(${task.id}, this.value)">
                    <option value="todo" ${task.status === 'todo' ? 'selected' : ''}>To Do</option>
                    <option value="in-progress" ${task.status === 'in-progress' ? 'selected' : ''}>In Progress</option>
                    <option value="done" ${task.status === 'done' ? 'selected' : ''}>Done</option>
                </select>
            </td>
            <td data-testid="task-priority-${task.id}">${task.priority}</td>
            <td>
                <button class="btn-danger" data-testid="delete-task-btn-${task.id}" onclick="deleteTask(${task.id})">Delete</button>
            </td>
        `;
        taskTbody.appendChild(tr);
    });
}

init();
