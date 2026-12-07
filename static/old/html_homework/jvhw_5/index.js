const input = document.getElementById("subjectInput");
const addButton = document.getElementById("addButton");
const subjectList = document.getElementById("subjectList");

addButton.addEventListener("click", function () {

    const subjectName = input.value.trim();

    if (subjectName === "") {
        alert("Please enter a subject name");
        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = subjectName;

    const actions = document.createElement("div");
    actions.className = "actions";

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.className = "edit";

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete";

    editButton.addEventListener("click", function () {

        const newName = prompt("Enter new subject name:");

        if (newName === null) {
            return;
        }

        if (newName.trim() === "") {
            alert("Subject name cannot be empty");
            return;
        }

        span.textContent = newName.trim();
    });

    deleteButton.addEventListener("click", function () {

        const confirmDelete = confirm("Are you sure you want to delete this subject?");

        if (confirmDelete) {
            subjectList.removeChild(li);
        }
    });

    actions.appendChild(editButton);
    actions.appendChild(deleteButton);

    li.appendChild(span);
    li.appendChild(actions);

    subjectList.appendChild(li);

    input.value = "";
});