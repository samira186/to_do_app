# TaskFlow - To-Do Application

TaskFlow is a simple responsive to-do application built with HTML, CSS and plain JavaScript. Users can load, add, complete and delete tasks.

## API
This project uses the JSONPlaceholder public API: https://jsonplaceholder.typicode.com/todos?_limit=10

## File responsibilities
- `index.html` contains the page structure and loads the main JavaScript module.
- `css/style.css` contains the original responsive design.
- `js/api.js` communicates with the API using `fetch`.
- `js/ui.js` creates and updates the HTML elements.
- `js/main.js` connects the API and UI modules and handles task actions.

## How to run
1. Open the `todo-app` folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already installed.
3. Right-click `index.html` and select **Open with Live Server**.
4. The application will open in your browser.

Note: Do not open `index.html` by double-clicking it. ES modules require a local web server such as Live Server.

Tasks are stored in memory only. Refreshing the page loads the original tasks from the API again.
