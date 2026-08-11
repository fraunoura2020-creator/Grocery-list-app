// ========================
// ✅ Part 1: Select Elements from the DOM
// ========================

let input = document.getElementById("todo-input");
let submit = document.querySelector(".add-btn");
let todoList = document.querySelector(".todo-list");
let controls = document.querySelector(".controls");

let pendingToDo = document.getElementById("pending");
let completedToDo = document.getElementById("completed");
let allToDo = document.getElementById("all");

let cleanAllBtn = document.querySelector(".clear-btn");
let Alerts = document.querySelector(".alert");

let counter = document.getElementById("counter");

let counterLeft = 0;
let counterCompleted = 0;

let todosArray = [];


// ========================
// ✅ Part 2: Add or Update Todo
// ========================

submit.onclick = function () {

    if (input.value !== "") {

        if (isHTML(input.value)) {

            displayAlert("These tags are not allowed", "danger");

        } else {

            if (submit.value === "update") {

                editTodoByID(
                    submit.getAttribute("data-id"),
                    input.value
                );

                submit.value = "add";
                submit.removeAttribute("data-id");

                displayAlert(
                    "Todo updated successfully",
                    "success"
                );

            } else {

                addTodoItem(input.value);

                let allTab = document.getElementById("all");
                allTab.click();

                displayAlert(
                    "Todo added successfully",
                    "success"
                );
            }

            input.value = "";
        }

    } else {

        displayAlert(
            "Please enter a todo",
            "danger"
        );
    }
};


// ========================
// ✅ Part 3: Load Saved Todos
// ========================

getTodosDataFromLocalStorage();


// ========================
// ✅ Part 4: Add Todo to Array and Save
// ========================

function addTodoItem(todoTitle) {

    let todoItemObj = {
        id: Date.now(),
        title: todoTitle,
        completed: false
    };

    todosArray.push(todoItemObj);

    addTodoItemToHTML(todoItemObj);

    addTodosDataToLocalStorage(todosArray);
}


// ========================
// ✅ Part 5: Render Todo Item
// ========================

function addTodoItemToHTML(todoItemObj) {

    const todoItem = document.createElement("div");

    todoItem.classList.add("todo-item");

    if (todoItemObj.completed) {
        todoItem.classList.add("completed");
    }

    todoItem.setAttribute("data-id", todoItemObj.id);

    todoItem.innerHTML = `
        <input type="checkbox" ${todoItemObj.completed ? "checked" : ""}>

        <span class="todo-text">
            ${todoItemObj.title}
        </span>

        <div class="btns">
            <button class="edit">Edit</button>
            <button class="delete">Delete</button>
        </div>
    `;

    todoList.appendChild(todoItem);

    updateCounter();
}


// ========================
// ✅ Part 6: Toggle Completed Checkbox
// ========================

function toggleTodoStatusById(clickedCheckbox) {

    let todoItemElement = clickedCheckbox.closest(".todo-item");

    let todoId = Number(todoItemElement.dataset.id);

    toggleTodoStatusByIDandTodoItem(
        todoId,
        todoItemElement
    );
}


function toggleTodoStatusByIDandTodoItem(id, todoItemElement) {

    todosArray = todosArray.map(todo => {

        if (todo.id === id) {

            todo.completed = !todo.completed;

            if (todo.completed) {

                todoItemElement.classList.add("completed");

            } else {

                todoItemElement.classList.remove("completed");
            }
        }

        return todo;
    });

    addTodosDataToLocalStorage(todosArray);

    updateCounter();
}


// ========================
// ✅ Part 7: Save Todos to Local Storage
// ========================

function addTodosDataToLocalStorage(todosArray) {

    localStorage.setItem(
        "todos",
        JSON.stringify(todosArray)
    );
}


// ========================
// ✅ Part 8: Get Todos from Local Storage
// ========================

function getTodosDataFromLocalStorage() {

    let todos = localStorage.getItem("todos");

    if (todos) {

        todosArray = JSON.parse(todos);

        todoList.innerHTML = "";

        todosArray.forEach(todoItemObj => {
            addTodoItemToHTML(todoItemObj);
        });
    }
}


// ========================
// ✅ Part 9: Delete Todo
// ========================

function deleteTodoByID(todoId) {

    todosArray = todosArray.filter(
        todo => todo.id !== todoId
    );

    addTodosDataToLocalStorage(todosArray);

    getTodosDataFromLocalStorage();
}


// ========================
// ✅ Part 10: Edit Todo
// ========================

function editTodoByID(id, text) {

    todosArray = todosArray.map(todo => {

        if (todo.id == id) {
            todo.title = text;
        }

        return todo;
    });

    addTodosDataToLocalStorage(todosArray);

    getTodosDataFromLocalStorage();
}


// ========================
// ✅ Part 11: Filter Tabs
// ========================

controls.addEventListener("click", (event) => {

    const id = event.target.id;

    document
        .querySelectorAll(".controls button")
        .forEach(btn => {
            btn.classList.remove("active");
        });

    event.target.classList.add("active");


    if (id === "all") {

        showAllTodos();

    } else if (id === "pending") {

        showPendingTodos();

    } else if (id === "completed") {

        showCompletedTodos();
    }
});


// ========================
// ✅ Show All Todos
// ========================

function showAllTodos() {

    todoList.innerHTML = "";

    todosArray.forEach(todo => {
        addTodoItemToHTML(todo);
    });
}


// ========================
// ✅ Show Pending Todos
// ========================

function showPendingTodos() {

    todoList.innerHTML = "";

    todosArray
        .filter(todo => !todo.completed)
        .forEach(todo => {
            addTodoItemToHTML(todo);
        });
}


// ========================
// ✅ Show Completed Todos
// ========================

function showCompletedTodos() {

    todoList.innerHTML = "";

    todosArray
        .filter(todo => todo.completed)
        .forEach(todo => {
            addTodoItemToHTML(todo);
        });
}


// ========================
// ✅ Part 12: Edit / Delete / Check
// ========================

todoList.addEventListener("click", (event) => {

    const target = event.target;

    const parent = target.closest(".todo-item");

    if (!parent) return;

    const id = Number(parent.dataset.id);


    // ========================
    // 🗑️ Delete
    // ========================

    if (target.classList.contains("delete")) {

        deleteTodoByID(id);

        displayAlert(
            "Task deleted",
            "danger"
        );
    }


    // ========================
    // ✏️ Edit
    // ========================

    else if (target.classList.contains("edit")) {

        input.value =
            parent.querySelector(".todo-text").textContent;

        submit.value = "update";

        submit.setAttribute(
            "data-id",
            id
        );
    }


    // ========================
    // ☑️ Checkbox
    // ========================

    else if (target.type === "checkbox") {

        toggleTodoStatusById(target);
    }
});


// ========================
// ✅ Part 13: Display Alert
// ========================

function displayAlert(message, type) {

    Alerts.textContent = message;

    Alerts.classList.remove("success", "danger");

    Alerts.classList.add(type);

    Alerts.style.display = "block";

    setTimeout(() => {

        Alerts.style.display = "none";

    }, 2000);
}


// ========================
// ✅ Part 14: Prevent HTML Tags
// ========================

function isHTML(str) {

    let doc = new DOMParser().parseFromString(
        str,
        "text/html"
    );

    return Array.from(
        doc.body.childNodes
    ).some(
        node => node.nodeType === 1
    );
}


// ========================
// ✅ Part 15: Update Counter
// ========================

function updateCounter() {

    let completed =
        todosArray.filter(todo => todo.completed).length;

    let pending =
        todosArray.length - completed;

    counter.textContent =
        `${pending} pending | ${completed} completed`;
}


// ========================
// ✅ Part 16: Allow Enter Key to Submit
// ========================

input.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        submit.click();
    }
});