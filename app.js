var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
// DOM Elements
var form = document.getElementById("task-form");
var taskNameInput = document.getElementById("task-name");
var taskDateInput = document.getElementById("task-date");
var taskList = document.getElementById("task-list");
// Load tasks from localStorage
var tasks = loadTasks();
// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
// Load tasks function
function loadTasks() {
    var storedTasks = localStorage.getItem("tasks");
    return storedTasks ? JSON.parse(storedTasks) : [];
}
// Render tasks to UI
function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach(function (task) {
        var li = document.createElement("li");
        var checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.addEventListener("change", function () { return toggleTask(task.id); });
        var span = document.createElement("span");
        span.textContent = "".concat(task.name, " (Due: ").concat(task.dueDate, ")");
        if (task.completed) {
            span.classList.add("completed");
        }
        var deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete");
        deleteButton.addEventListener("click", function () { return deleteTask(task.id); });
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });
}
// Add task
form.addEventListener("submit", function (e) {
    e.preventDefault();
    var newTask = {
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
function toggleTask(id) {
    tasks = tasks.map(function (task) {
        return task.id === id ? __assign(__assign({}, task), { completed: !task.completed }) : task;
    });
    saveTasks();
    renderTasks();
}
// Delete task
function deleteTask(id) {
    tasks = tasks.filter(function (task) { return task.id !== id; });
    saveTasks();
    renderTasks();
}
// Initial render
renderTasks();
