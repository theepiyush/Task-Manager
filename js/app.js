// ===========================
// Global Variables
// ===========================

let tasks = [];
let currentFilter = "all";

// ===========================
// DOM Elements
// ===========================

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");

const allBtn = document.getElementById("allBtn");
const activeBtn = document.getElementById("activeBtn");
const completedBtn = document.getElementById("completedBtn");

const searchTask = document.getElementById("searchTask");
const clearCompleted = document.getElementById("clearCompleted");
const themeToggle = document.getElementById("themeToggle");

// ===========================
// Add Task
// ===========================

taskForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    const exists = tasks.some(task =>
        task.text.toLowerCase() === text.toLowerCase()
    );

    if (exists) {
        alert("Task already exists.");
        return;
    }

    const task = {
        id: Date.now(),
        text: text,
        completed: false,
        date: new Date().toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        })
    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    taskInput.value = "";

});

// ===========================
// Filter Buttons
// ===========================

allBtn.addEventListener("click", function () {

    currentFilter = "all";

    setActiveButton(allBtn);

    renderTasks();

});

activeBtn.addEventListener("click", function () {

    currentFilter = "active";

    setActiveButton(activeBtn);

    renderTasks();

});

completedBtn.addEventListener("click", function () {

    currentFilter = "completed";

    setActiveButton(completedBtn);

    renderTasks();

});

// ===========================
// Search
// ===========================

if (searchTask) {

    searchTask.addEventListener("keyup", function () {

        renderTasks();

    });

}

// ===========================
// Clear Completed
// ===========================

if (clearCompleted) {

    clearCompleted.addEventListener("click", function () {

        if (!confirm("Clear all completed tasks?")) {
            return;
        }

        tasks = tasks.filter(task => !task.completed);

        saveTasks();

        renderTasks();

    });

}

// ===========================
// Theme Toggle
// ===========================

if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("dark");

        const darkMode = document.body.classList.contains("dark");

        localStorage.setItem("theme", darkMode ? "dark" : "light");

        themeToggle.innerHTML = darkMode
            ? "☀ Light Mode"
            : "🌙 Dark Mode";

    });

}

// ===========================
// ESC Key
// ===========================

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        taskInput.value = "";

        taskInput.focus();

    }

});

// ===========================
// Active Filter Button
// ===========================

function setActiveButton(activeButton) {

    document.querySelectorAll(".filters button").forEach(button => {

        button.classList.remove("active");

    });

    activeButton.classList.add("active");

}

// ===========================
// Load Data
// ===========================

window.onload = function () {

    tasks = loadTasks();

    setActiveButton(allBtn);

    renderTasks();

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark");

        themeToggle.innerHTML = "☀ Light Mode";

    }

};