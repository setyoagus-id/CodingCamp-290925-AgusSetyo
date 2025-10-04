///initialize empty array
let todos = [];

///initialize filter
let currentFilter = 'all';

function addTodo() {
    ///get input value
    const todoInput = document.getElementById("todo-input");
    const dateInput = document.getElementById("date-input");

    ///validate input
    if (validateInput(todoInput.value, dateInput.value)) {
        const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });

        let status = "";
        if (today < dateInput.value){
            status = "Pending";
        } else if (today > dateInput.value){
            status = "Overdue";
        } else {
            status = "Ongoing";
        }

        ///add todo to array
        let todo = { task: todoInput.value, date: dateInput.value, status: status};
        todos.push(todo);

        ///render todos
        displayTodo();
    }
}

function displayTodo() {
    ///query selector
    const todoList = document.getElementById("todo-table");

    //clear existing todos
    todoList.innerHTML = '';

    ///render todos filtered by currentFilter
    todos.forEach((todo, index) => {
        if (currentFilter === 'all' || todo.status === currentFilter) {
            ///create table row
            const row = document.createElement("tr");
            row.classList.add("bg-white", "text-black", "even:bg-gray-100");
            row.innerHTML = `
                <td class="py-2 px-4 text-center">${todo.task}</td>
                <td class="py-2 px-4 text-center">${todo.date}</td>
                <td class="py-2 px-4 text-center">${todo.status}</td>
                <td class="py-2 px-4 text-center">
                    <button type="button" onclick="deleteTodo(${index})" class="bg-red-500 text-white rounded px-3 py-1">Delete</button>
                </td>
            `;

            ///append row to table
            todoList.appendChild(row);
        }
    });

    ///if no rows, add no content message
    if (todoList.children.length === 0) {
        const row = document.createElement("tr");
        row.classList.add("bg-white", "text-black", "even:bg-gray-100");
        row.innerHTML = `<td colspan="4" class="py-2 px-4 text-center">No content</td>`;
        todoList.appendChild(row);
    }

}

function deleteAllTodo() {
    ///clear array
    todos = [];

    ///render todos
    displayTodo();
}

function deleteTodo(index) {
    todos.splice(index,1);
    displayTodo();
} 


///validate input
function validateInput(todo, date) {
    ///check if input is empty
    if (todo === '' || date === '') {
        ///show alert
        alert("Please fill in all fields.");
        return false;
    }

    ///input is valid
    return true;
}

///filter change handler
document.getElementById('status-filter').addEventListener('change', function() {
    currentFilter = this.value;
    displayTodo();
});

///initial display
displayTodo();
