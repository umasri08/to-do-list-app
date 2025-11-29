const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");

document.addEventListener("DOMContentLoaded", loadTasks);
addBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const task = { id: Date.now(), text: taskText, completed: false };
  const tasks = getTasks();
  tasks.push(task);
  saveTasks(tasks);
  renderTasks();
  taskInput.value = "";
}

function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = "";
  const tasks = getTasks();
  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";
    li.innerHTML = `
      <span onclick="toggleTask(${task.id})">${task.text}</span>
      <div class="actions">
        <button class="edit" onclick="editTask(${task.id})">Edit</button>
        <button class="delete" onclick="deleteTask(${task.id})">Delete</button>
      </div>
    `;
    taskList.appendChild(li);
  });
}

function toggleTask(id) {
  const tasks = getTasks().map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks(tasks);
  renderTasks();
}

function editTask(id) {
  const tasks = getTasks();
  const taskToEdit = tasks.find((task) => task.id === id);
  const newText = prompt("Edit your task:", taskToEdit.text);
  if (newText !== null && newText.trim() !== "") {
    taskToEdit.text = newText.trim();
    saveTasks(tasks);
    renderTasks();
  }
}

function deleteTask(id) {
  const tasks = getTasks().filter((task) => task.id !== id);
  saveTasks(tasks);
  renderTasks();
}
