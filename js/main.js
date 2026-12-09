// main.js connects the API and UI modules and handles application logic.

import { getTasks } from "./api.js";
import {
  showLoading,
  showError,
  renderTasks,
  getTaskInput,
  clearTaskInput,
  showFormMessage,
  clearFormMessage
} from "./ui.js";

const taskForm = document.querySelector("#task-form");
const taskList = document.querySelector("#task-list");

let tasks = [];

async function loadTasks() {
  showLoading();

  try {
    tasks = await getTasks();
    renderTasks(tasks);
  } catch (error) {
    showError("Sorry, we couldn't load your tasks. Please check your internet connection and try again.");
    console.error(error);
  }
}

function addTask(title) {
  const newTask = {
    id: Date.now(),
    title: title,
    completed: false
  };

  tasks.unshift(newTask);
  renderTasks(tasks);
}

function toggleTask(taskId) {
  tasks = tasks.map((task) => {
    if (task.id === taskId) {
      return { ...task, completed: !task.completed };
    }
    return task;
  });

  renderTasks(tasks);
}

function deleteTask(taskId) {
  tasks = tasks.filter((task) => task.id !== taskId);
  renderTasks(tasks);
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = getTaskInput();

  if (title === "") {
    showFormMessage("Please enter a task before adding.");
    return;
  }

  clearFormMessage();
  addTask(title);
  clearTaskInput();
});

taskList.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-action]");

  if (!actionButton) {
    return;
  }

  const taskItem = actionButton.closest(".task-item");
  const taskId = Number(taskItem.dataset.id);

  if (actionButton.dataset.action === "delete") {
    deleteTask(taskId);
  }
});

taskList.addEventListener("change", (event) => {
  if (event.target.matches('[data-action="toggle"]')) {
    const taskItem = event.target.closest(".task-item");
    const taskId = Number(taskItem.dataset.id);
    toggleTask(taskId);
  }
});

loadTasks();
