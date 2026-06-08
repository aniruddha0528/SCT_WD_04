let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask(){
    let text = document.getElementById("taskInput").value;
    let date = document.getElementById("dateInput").value;
    let priority = document.getElementById("priority").value;

    if(text === "") return;

    tasks.push({
        id: Date.now(),
        text,
        date,
        priority,
        done: false
    });

    saveTasks();
    renderTasks();

    document.getElementById("taskInput").value = "";
}

function renderTasks(filter = "all"){
    let list = document.getElementById("taskList");
    let search = document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    tasks
    .filter(task => {
        if(filter === "completed") return task.done;
        if(filter === "pending") return !task.done;
        return true;
    })
    .filter(task => task.text.toLowerCase().includes(search))
    .forEach(task => {

        let li = document.createElement("li");
        li.classList.add(task.priority.toLowerCase());

        li.innerHTML = `
            <div class="task-info ${task.done ? "done" : ""}">
                <b>${task.text}</b><br>
                <small>${task.date || ""}</small>
            </div>

            <div class="actions">
                <button onclick="toggleTask(${task.id})">✔</button>
                <button onclick="deleteTask(${task.id})">🗑</button>
                <button onclick="editTask(${task.id})">✏</button>
            </div>
        `;

        list.appendChild(li);
    });
}

function toggleTask(id){
    tasks = tasks.map(t =>
        t.id === id ? {...t, done: !t.done} : t
    );
    saveTasks();
    renderTasks();
}

function deleteTask(id){
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
}

function editTask(id){
    let newText = prompt("Edit task:");
    if(!newText) return;

    tasks = tasks.map(t =>
        t.id === id ? {...t, text: newText} : t
    );

    saveTasks();
    renderTasks();
}

function filterTasks(type){
    renderTasks(type);
}

document.getElementById("search").addEventListener("input", () => {
    renderTasks();
});

renderTasks();