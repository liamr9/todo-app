// ===========================================================
// script.js (Stage 3): tasks now SURVIVE a refresh.
//
// THE BIG CHANGE: the DATA is now the "source of truth".
//   Before: we changed the page directly, and the page WAS the data.
//   Now:    1. we keep a list of tasks in a variable   (the data)
//           2. we draw the page FROM that list         (render)
//           3. we save that list in the browser        (save)
//           4. when the page opens, we load it back    (load)
// ===========================================================


// ---- Find the elements on the page (same as before) ----
const taskInput = document.getElementById("task-input");
const addButton = document.getElementById("add-button");
const taskList  = document.getElementById("task-list");


// ---- THE DATA ----
// An ARRAY is a list of things, written with square brackets [ ].
// Each task is an OBJECT: a bundle of related info, written with { }.
// Example of what this array can look like:
//   [
//     { text: "Buy milk", done: false },
//     { text: "Gym",      done: true  }
//   ]
// "let" (not "const") because we'll replace this list later.

let tasks = [];


// ---- SAVE: put the tasks into the browser's storage ----
// localStorage can only store TEXT, so we convert the array into text
// with JSON.stringify. JSON is the standard text format for data on the web.
// Our array becomes text like: '[{"text":"Buy milk","done":false}]'

function saveTasks() {
  const asText = JSON.stringify(tasks);
  localStorage.setItem("tasks", asText);
  console.log("Saved:", asText);
}


// ---- LOAD: get the tasks back out of storage ----
// JSON.parse does the reverse: turns the text back into a real array.

function loadTasks() {
  const savedText = localStorage.getItem("tasks");

  // The very first time, nothing has been saved yet, so savedText is null
  // ("nothing"). Only load if there's something there.
  if (savedText !== null) {
    tasks = JSON.parse(savedText);
  }
  console.log("Loaded:", tasks);
}


// ---- RENDER: draw the page FROM the data ----
// This wipes the list on screen and rebuilds it from the tasks array.
// Whenever the data changes, we call render() so the page matches.

function render() {
  // 1. Empty the list on the page.
  taskList.innerHTML = "";

  // 2. Go through each task in the array, one at a time.
  //    forEach = "for each item in this list, do the following".
  //    'task' is the current task; 'index' is its position (0, 1, 2...).
  tasks.forEach(function (task, index) {

    // Build the <li> with its text and ✕ button (same as Stage 2).
    const newItem = document.createElement("li");

    const taskText = document.createElement("span");
    taskText.textContent = task.text;   // the "text" part of the object

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "✕";
    deleteButton.className = "delete-button";

    // If the data says this task is done, add the "done" class.
    if (task.done) {
      newItem.classList.add("done");
    }

    // CLICK TEXT: flip done true/false IN THE DATA, then save + redraw.
    // The ! means "not": !true is false, !false is true.
    taskText.addEventListener("click", function () {
      tasks[index].done = !tasks[index].done;
      saveTasks();
      render();
    });

    // CLICK ✕: remove this task FROM THE DATA, then save + redraw.
    // splice(index, 1) means "remove 1 item at this position".
    deleteButton.addEventListener("click", function () {
      tasks.splice(index, 1);
      saveTasks();
      render();
    });

    newItem.appendChild(taskText);
    newItem.appendChild(deleteButton);
    taskList.appendChild(newItem);
  });
}


// ---- ADD: put a new task INTO THE DATA, then save + redraw ----

function addTask() {
  // .trim() removes spaces from the start/end, so "   " counts as empty.
  const text = taskInput.value.trim();

  if (text === "") {
    return;
  }

  // push = add an item to the end of an array.
  tasks.push({ text: text, done: false });

  taskInput.value = "";
  saveTasks();
  render();
}


// ---- EVENTS (same as before) ----
addButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});


// ---- START UP: runs once when the page opens ----
// Load any saved tasks, then draw them.
loadTasks();
render();
