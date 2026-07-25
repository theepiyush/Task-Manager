// ===========================
// Save Tasks
// ===========================

function saveTasks() {

    try {

        localStorage.setItem("tasks", JSON.stringify(tasks));

    } catch (error) {

        console.error("Error saving tasks:", error);

        alert("Unable to save tasks.");

    }

}

// ===========================
// Load Tasks
// ===========================

function loadTasks() {

    try {

        const data = localStorage.getItem("tasks");

        return data ? JSON.parse(data) : [];

    } catch (error) {

        console.error("Error loading tasks:", error);

        return [];

    }

}

// ===========================
// Remove All Tasks
// ===========================

function clearAllTasks() {

    localStorage.removeItem("tasks");

    tasks = [];

    renderTasks();

}