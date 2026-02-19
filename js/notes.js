// =====================================
// LOGIN CHECK
// =====================================
const token = localStorage.getItem("token");
const userId = localStorage.getItem("userId");
const username = localStorage.getItem("username");

if (!token || !userId) {
    window.location.href = "index.html";
}

// =====================================
// API URL
// =====================================
const API = "http://localhost:8080/api/notes";

// =====================================
// SELECT ELEMENTS
// =====================================
const overlaybox = document.querySelector(".overlay");
const popupbox = document.querySelector(".popup");
const addnewtask = document.getElementById("add-new-task");
const deletetask = document.getElementById("delete-task");
const container = document.querySelector(".taskcontainer");
const taskNameInput = document.getElementById("task-name-input");
const taskDateInput = document.getElementById("task-date-input");
const taskDescriptionInput = document.getElementById("task-description-input");
const taskForm = document.getElementById("task-form");

// =====================================
// SHOW USERNAME ON PAGE (Optional)
// =====================================
document.querySelector(".header h1").innerText =
    `Welcome ${username} 📌`;

// =====================================
// SHOW POPUP
// =====================================
addnewtask.addEventListener("click", () => {
    popupbox.style.display = "block";
    overlaybox.style.display = "block";
});

// =====================================
// CLOSE POPUP
// =====================================
deletetask.addEventListener("click", () => {
    popupbox.style.display = "none";
    overlaybox.style.display = "none";
    taskForm.reset();
});

// =====================================
// LOAD USER TASKS
// =====================================
async function loadTasks() {
    try {
        const response = await fetch(`${API}/user/${userId}`);

        const tasks = await response.json();

        container.innerHTML = "";

        tasks.forEach(task => {
            createTaskElement(task);
        });

    } catch (error) {
        console.error("Error loading tasks:", error);
    }
}

// =====================================
// CREATE TASK ELEMENT
// =====================================
function createTaskElement(task) {

    const div = document.createElement("div");
    div.classList.add("content");

    div.innerHTML = `
        <h1>${task.title}</h1>
        <h4>${task.date}</h4>
        <p>${task.description}</p>
        <button class="delete-btn">Delete</button>
    `;

    div.querySelector(".delete-btn").addEventListener("click", () => {
        deleteTask(task.id);
    });

    container.appendChild(div);
}

// =====================================
// ADD TASK (USER BASED)
// =====================================
taskForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const taskData = {
        title: taskNameInput.value,
        date: taskDateInput.value,
        description: taskDescriptionInput.value
    };

    try {
        const response = await fetch(`${API}/user/${userId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(taskData)
        });

        if (response.ok) {
            popupbox.style.display = "none";
            overlaybox.style.display = "none";
            taskForm.reset();
            loadTasks();
        }

    } catch (error) {
        console.error("Add task error:", error);
    }
});

// =====================================
// DELETE TASK
// =====================================
async function deleteTask(id) {

    try {
        await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        loadTasks();

    } catch (error) {
        console.error("Delete error:", error);
    }
}

// =====================================
// LOGOUT FUNCTION
// =====================================
function logout() {
    localStorage.clear();
    window.location.href = "index.html";
}

// =====================================
// LOAD ON PAGE OPEN
// =====================================
loadTasks();
