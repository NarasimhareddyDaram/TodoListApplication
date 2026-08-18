let todoItemsContainer = document.getElementById("todoItemsContainer");
let addtodobutton = document.getElementById("addtodobutton");

addtodobutton.onclick = function() {
    onaddtodo();
}
let todoList = [{
        text: "Learn HTML",
        uniqueNo: 1
    },
    {
        text: "Learn CSS",
        uniqueNo: 2
    },
    {
        text: "Learn Javascript",
        uniqueNo: 3
    },
    {
        text: "Learn BootStrap",
        uniqueNo: 4
    }
];

function createAndAppend(todo) {
    let checkboxid = "checkbox" + todo.uniqueNo;
    let labelid = "label" + todo.uniqueNo;
    let todoid = "todo" + todo.uniqueNo;
    let todoElement = document.createElement('li');
    todoElement.classList.add("todo-item-container", "d-flex", "flex-row");
    todoElement.id = todoid;
    todoItemsContainer.appendChild(todoElement);

    function onTodostatusChange(checkboxid, labelid) {
        let checkboxElement = document.getElementById(checkboxid);
        console.log(checkboxElement.checked);
        let labelelement = document.getElementById(labelid);
        labelelement.classList.toggle("checked");
    }

    function onDeleteTodo(todoid) {
        console.log("delete clicked", todoid);
        let todoElement = document.getElementById(todoid);
        todoItemsContainer.removeChild(todoElement);
    }

    let inputElement = document.createElement('input');
    inputElement.type = "checkbox";
    inputElement.id = checkboxid;
    inputElement.classList.add("checkbox-input");
    inputElement.onclick = function() {
        onTodostatusChange(checkboxid, labelid);
    }
    todoElement.appendChild(inputElement);

    let labelContainer = document.createElement('div');
    labelContainer.classList.add("d-flex", "flex-row", "label-container");
    todoElement.appendChild(labelContainer);

    let labelElement = document.createElement('label');
    labelElement.setAttribute("For", checkboxid);
    labelElement.classList.add("checkbox-label");
    labelElement.textContent = todo.text;
    labelContainer.appendChild(labelElement);
    labelElement.id = labelid;

    let deleteiconElement = document.createElement('div');
    deleteiconElement.classList.add("delete-icon-container");
    deleteiconElement.onclick = function() {
        onDeleteTodo(todoid);
    };
    labelContainer.appendChild(deleteiconElement);

    let deleteIcon = document.createElement('i');
    deleteIcon.classList.add("far", "fa-trash-alt", "delete-icon");
    deleteiconElement.appendChild(deleteIcon);
}

function onaddtodo() {
    let todoscount = todoList.length;
    todoscount = todoscount + 1;

    let userinputelement = document.getElementById("todoUserInput");
    let uservalue = userinputelement.value;

    if (uservalue === "") {
        alert("Enter valid Input");
        return;
    }

    let newtodo = {
        text: uservalue,
        uniqueNo: todoscount
    }
    createAndAppend(newtodo);
    userinputelement.value = "";
}
for (let eachtodo of todoList) {
    createAndAppend(eachtodo);
}