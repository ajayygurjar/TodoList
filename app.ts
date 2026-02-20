// Interface for a Task
interface Task {
    id: number;
    name: string;
    dueDate: string;
    completed: boolean;
}

// DOM Elements
const form = document.getElementById("task-form") as HTMLFormElement;
const taskNameInput = document.getElementById("task-name") as HTMLInputElement;
const taskDateInput = document.getElementById("task-date") as HTMLInputElement;
const taskList = document.getElementById("task-list") as HTMLUListElement;

// Load tasks from localStorage
let tasks: Task[] = loadTasks();

// Save tasks to localStorage
function saveTasks(): void {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks function
function loadTasks(): Task[] {
    const storedTasks = localStorage.getItem("tasks");
    return storedTasks ? JSON.parse(storedTasks) : [];
}

// Render tasks to UI
function renderTasks(): void {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.addEventListener("change", () => toggleTask(task.id));

        const span = document.createElement("span");
        span.textContent = `${task.name} (Due: ${task.dueDate})`;
        if (task.completed) {
            span.classList.add("completed");
        }

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete");
        deleteButton.addEventListener("click", () => deleteTask(task.id));

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });
}

// Add task
form.addEventListener("submit", (e: Event) => {
    e.preventDefault();

    const newTask: Task = {
        id: Date.now(),
        name: taskNameInput.value,
        dueDate: taskDateInput.value,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();

    form.reset();
});

// Toggle task completion
function toggleTask(id: number): void {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );

    saveTasks();
    renderTasks();
}

// Delete task
function deleteTask(id: number): void {
    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
}

// Initial render
renderTasks();
