// ui.js is responsible only for creating and updating HTML.

const taskList = document.querySelector("#task-list");
const statusMessage = document.querySelector("#status-message");
const taskCount = document.querySelector("#task-count");
const taskBadge = document.querySelector("#task-badge");
const progressFill = document.querySelector("#progress-fill");
const formMessage = document.querySelector("#form-message");
const taskInput = document.querySelector("#task-input");

export function showLoading() {
  statusMessage.className = "status-message";
  statusMessage.innerHTML = '<span class="loader" aria-hidden="true"></span> Loading your tasks...';
  taskList.innerHTML = "";
}

export function showError(message) {
  statusMessage.className = "status-message error";
  statusMessage.textContent = message;
  taskList.innerHTML = "";
}

export function clearStatus() {
  statusMessage.textContent = "";
  statusMessage.className = "status-message";
}

export function showEmpty() {
  taskList.innerHTML = `
    <li class="empty-state">
      <strong>Nothing here yet</strong>
      Add a task above and make a fresh start.
    </li>`;
}

export function renderTasks(tasks) {
  clearStatus();
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    showEmpty();
  } else {
    tasks.forEach((task) => {
      const item = document.createElement("li");
      item.className = task.completed ? "task-item completed" : "task-item";
      item.dataset.id = task.id;

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "task-check";
      checkbox.checked = task.completed;
      checkbox.setAttribute("aria-label", `Mark "${task.title}" as ${task.completed ? "incomplete" : "complete"}`);
      checkbox.dataset.action = "toggle";

      const title = document.createElement("span");
      title.className = "task-title";
      title.textContent = task.title;

      const actions = document.createElement("div");
      actions.className = "task-actions";

      const status = document.createElement("span");
      status.className = "task-status";
      status.textContent = task.completed ? "COMPLETED" : "TO DO";

      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.className = "delete-button";
      deleteButton.textContent = "×";
      deleteButton.setAttribute("aria-label", `Delete "${task.title}"`);
      deleteButton.dataset.action = "delete";

      actions.append(status, deleteButton);
      item.append(checkbox, title, actions);
      taskList.append(item);
    });
  }

  updateProgress(tasks);
}

function updateProgress(tasks) {
  const completed = tasks.filter((task) => task.completed).length;
  const total = tasks.length;
  const percentage = total === 0 ? 0 : (completed / total) * 100;

  taskCount.textContent = `${completed} of ${total} completed`;
  taskBadge.textContent = `${total} ${total === 1 ? "task" : "tasks"}`;
  progressFill.style.width = `${percentage}%`;
}

export function showFormMessage(message) {
  formMessage.textContent = message;
}

export function clearFormMessage() {
  formMessage.textContent = "";
}

export function clearTaskInput() {
  taskInput.value = "";
  taskInput.focus();
}

export function getTaskInput() {
  return taskInput.value.trim();
}
