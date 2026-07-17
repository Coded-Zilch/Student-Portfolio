const taskinput = document.getElementById("taskinput");
const addtaskbtn = document.getElementById("addtaskbtn");
const tasklist = document.getElementById("tasklist");
addtaskbtn.addEventListener("click", function () {
    const task = taskinput.value;
    if (task == "") {
        alert("please enter a task");
        return;
    }
    const li = document.createElement("li");
    li.textContent = task;
    li.addEventListener("click", function () {
        li.style.textDecoration = "line-through";
        li.style.color = "gray";
    });
    const deletebtn = document.createElement("button");
    deletebtn.textContent = "delete";
    deletebtn.style.marginLeft = "15px";
    deletebtn.addEventListener("click", function () {
        li.remove();
    });
    li.appendChild(deletebtn);
    tasklist.appendChild(li);
    taskinput.value = "";
});

