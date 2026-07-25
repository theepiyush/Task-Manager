// ===========================
// Update Statistics
// ===========================

function updateStats() {

    const total = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    const active = total - completed;

    const percentage =
        total === 0 ? 0 : Math.round((completed / total) * 100);

    const totalElement = document.getElementById("totalTasks");
    const activeElement = document.getElementById("activeTasks");
    const completedElement = document.getElementById("completedTasks");

    if (totalElement) {

        totalElement.textContent = total;

    }

    if (activeElement) {

        activeElement.textContent = active;

    }

    if (completedElement) {

        completedElement.textContent = `${completed} (${percentage}%)`;

    }

}