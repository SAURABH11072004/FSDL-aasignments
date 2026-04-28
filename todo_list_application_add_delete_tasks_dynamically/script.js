function addTask() {
    let taskText = document.getElementById("taskInput").value;

    if (taskText.trim() === "") {
        alert("Please enter a task");
        return;
    }

    let newTask = document.createElement("div");
    newTask.className = "task-item";

    newTask.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
    `;

    document.getElementById("taskContainer").appendChild(newTask);

    document.getElementById("taskInput").value = "";
}

function deleteTask(buttonElement) {
    buttonElement.parentElement.remove();
}