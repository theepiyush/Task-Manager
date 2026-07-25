// ===========================
// Render Tasks
// ===========================

function renderTasks() {

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    // Filter Tasks
    let filteredTasks = tasks;

    if (currentFilter === "active") {

        filteredTasks = filteredTasks.filter(task => !task.completed);

    }

    if (currentFilter === "completed") {

        filteredTasks = filteredTasks.filter(task => task.completed);

    }

    // Search Tasks
    const searchBox = document.getElementById("searchTask");

    if (searchBox) {

        const keyword = searchBox.value.trim().toLowerCase();

        filteredTasks = filteredTasks.filter(task =>
            task.text.toLowerCase().includes(keyword)
        );

    }

    // Empty State
    if (filteredTasks.length === 0) {

        taskList.innerHTML = `
            <div class="empty-message">
                <h2>📋 No Tasks Found</h2>
                <p>Add a new task to get started.</p>
            </div>
        `;

        updateStats();

        return;
    }

    // Render Tasks
    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className = "task";

        if (task.completed) {

            li.classList.add("completed");

        }

        li.innerHTML = `

        <div class="task-left">

            <input
                type="checkbox"
                ${task.completed ? "checked" : ""}>

            <div>

                <span>${task.text}</span>

              <small>${task.date}</small>

            </div>

        </div>

        <div>

            <button class="edit-btn">

                Edit

            </button>

            <button class="delete-btn">

                Delete

            </button>

        </div>

        `;

        // Checkbox
        const checkbox = li.querySelector("input");

        checkbox.addEventListener("change", function () {

            task.completed = !task.completed;

            saveTasks();

            renderTasks();

        });

        // Delete
        const deleteBtn = li.querySelector(".delete-btn");

        deleteBtn.addEventListener("click", function () {

            if (!confirm("Are you sure you want to delete this task?")) {

                return;

            }

            tasks = tasks.filter(t => t.id !== task.id);

            saveTasks();

            renderTasks();

        });

        // Edit
        const editBtn = li.querySelector(".edit-btn");

        editBtn.addEventListener("click", function () {

            const newText = prompt("Edit Task", task.text);

            if (newText === null) {

                return;

            }

            const updatedText = newText.trim();

            if (updatedText === "") {

                alert("Task cannot be empty.");

                return;

            }

            task.text = updatedText;

            saveTasks();

            renderTasks();

        });

        taskList.appendChild(li);

    });

    updateStats();

}