const form = document.querySelector("form");
const del = document.querySelector("delete");
const container = document.querySelector("#taskList");

let tasks = localStorage.getItem("taskList") ? JSON.parse(localStorage.getItem("taskList")) : []; 

const mostrarTarefas = () => {
    console.log(tasks);
    container.innerHTML = ""; 
    tasks.forEach(e => { 
        console.log(e);
        container.innerHTML += `
        <li id= "${e.id}" style="display: flex; justify-content: space-between;">
        <div>
        <input type="checkbox" class="check" ${e.check ? "checked" : ""}/>
        <span>${e.nome}</span>
        </div>
        <div>
        <span class="material-symbols-outlined delete">del</span>
        <span class="material-symbols-outlined">edit</span>
        </div>
        </li>
        `
    });
    taskList();
}
const tarefa = () => {
    document.querySelectorAll("li").forEach(e => {
        e.addEventListener("click", a => {
            if(a.target.classList.value.includes("delete")){
                tasks = tasks.filter(t => t.id !== +e.id);
                salvarTarefas();
                mostrarTarefas();
            }
            if(a.target.classList.volue.includes("check")){
                const index = tasks.findIndex((t) => t.id === +e.id);
                tasks = tasks.filter((t) => t.id !== +e.id);
                mostrarTarefas();
                salvarTarefas();
            }
        });
    });
};

const salvarTarefas = () => {
    localStorage.setItem("taskList", JSON.stringify(tasks));
}

 form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (e.target[0].value.length > 0) {
            tasks.push({nome:e.target[0].value, id:Math.random(), check:false});
            localStorage.setItem("taskList", JSON.stringify(tasks));
            mostrarTarefas();
            e.target.reset();
        }
 });

  del.removeEventListener("submit", (e) => {
        e.preventDefault();
        if (e.target[0].value.length > 0) {
        }
 });

window.addEventListener("taskList", mostrarTarefas);
mostrarTarefas();
const dados = JSON.parse(localStorage.getItem("tasks"));
