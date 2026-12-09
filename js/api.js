// api.js is responsible only for communicating with the API.

const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=10";

export async function getTasks() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("The task service is currently unavailable.");
  }

  const tasks = await response.json();

  if (!Array.isArray(tasks)) {
    throw new Error("The server returned an unexpected response.");
  }

  return tasks;
}
