const taskForm = document.getElementById("taskForm"),
  taskInput = document.getElementById("taskInput"),
  taskList = document.getElementById("taskList"),
  themeBtn = document.getElementById("themeBtn"),
  logoutBtn = document.getElementById("logoutBtn");
const loggedUser = localStorage.getItem("loggedIn");
if (!loggedUser) window.location.href = "index.html";
let tasks = JSON.parse(localStorage.getItem(`tasks_${loggedUser}`)) || [];
const ctx = document.getElementById("tasksChart").getContext("2d");
const tasksChart = new Chart(ctx, {
  type: "doughnut",
  data: {
    labels: ["Pendentes", "Concluídas"],
    datasets: [{ data: [0, 0], backgroundColor: ["#ff7675", "#55efc4"] }],
  },
  options: { responsive: true },
});
function updateChart() {
  const done = tasks.filter((t) => t.completed).length,
    tasksPend = tasks.length - done;
  tasksChart.data.datasets[0].data = [tasksPend, done];
  tasksChart.update();
}
function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((t, i) => {
    const li = document.createElement("li");
    li.classList.toggle("completed", t.completed),
      (li.innerHTML = `${t.text}<div><button class="complete" data-index="${i}">✔</button><button class="delete" data-index="${i}">X</button></div>`),
      taskList.appendChild(li);
  }),
    updateChart();
}
taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const t = taskInput.value.trim();
  t &&
    (tasks.push({ text: t, completed: !1, createdAt: Date.now() }),
    localStorage.setItem(`tasks_${loggedUser}`, JSON.stringify(tasks)),
    renderTasks(),
    (taskInput.value = ""));
});
taskList.addEventListener("click", (e) => {
  const i = e.target.dataset.index;
  e.target.classList.contains("delete")
    ? (tasks.splice(i, 1), renderTasks())
    : e.target.classList.contains("complete") &&
      ((tasks[i].completed = !tasks[i].completed), renderTasks());
}),
  themeBtn.addEventListener("click", () => {
    toggleTheme();
  }),
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedIn"), (window.location.href = "index.html");
  }),
  renderTasks();
