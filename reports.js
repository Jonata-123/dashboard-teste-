const loggedUser = localStorage.getItem("loggedIn");
if (!loggedUser) window.location.href = "index.html";
let tasks = JSON.parse(localStorage.getItem(`tasks_${loggedUser}`)) || [];
const kpiTotal = document.getElementById("kpiTotal"),
  kpiDone = document.getElementById("kpiDone"),
  kpiOpen = document.getElementById("kpiOpen"),
  kpiRate = document.getElementById("kpiRate"),
  tbody = document.querySelector("#tasksTable tbody");
const filterStart = document.getElementById("filterStart"),
  filterEnd = document.getElementById("filterEnd"),
  applyFilter = document.getElementById("applyFilter");
function formatDate(ts) {
  const d = new Date(ts);
  return d.toLocaleDateString();
}
function filterTasks(tsks) {
  const s = filterStart.value
      ? new Date(filterStart.value).setHours(0, 0, 0, 0)
      : null,
    e = filterEnd.value
      ? new Date(filterEnd.value).setHours(23, 59, 59, 999)
      : null;
  return tsks.filter((t) => {
    const c = t.createdAt || 0;
    if (s && c < s) return !1;
    if (e && c > e) return !1;
    return !0;
  });
}
function renderReports(tsks) {
  const data = tsks || tasks,
    total = data.length,
    done = data.filter((t) => t.completed).length,
    open = total - done,
    rate = total > 0 ? Math.round((done / total) * 100) : 0;
  (kpiTotal.textContent = total),
    (kpiDone.textContent = done),
    (kpiOpen.textContent = open),
    (kpiRate.textContent = rate + "%"),
    (tbody.innerHTML = ""),
    data.forEach((t, i) => {
      const tr = document.createElement("tr");
      (tr.innerHTML = `<td>${i + 1}</td><td>${t.text}</td><td>${
        t.completed ? "Concluída" : "Pendente"
      }</td><td>${t.createdAt ? formatDate(t.createdAt) : "-"}</td>`),
        tbody.appendChild(tr);
    }),
    updateCharts(data);
}
function updateCharts(tsks) {
  const ctxLine = document.getElementById("lineLast7").getContext("2d"),
    ctxBar = document.getElementById("barLast6").getContext("2d");
  let last7 = new Array(7).fill(0),
    last6 = new Array(6).fill(0),
    now = new Date();
  tsks.forEach((t) => {
    if (t.completed) {
      let d = new Date(t.createdAt);
      let diff = Math.floor((now - d) / 864e5);
      diff < 7 && (last7[6 - diff] += 1);
      let m =
        now.getMonth() -
        d.getMonth() +
        12 * (now.getFullYear() - d.getFullYear());
      m < 6 && (last6[5 - m] += 1);
    }
  });
  window.lineChart && lineChart.destroy(),
    window.barChart && barChart.destroy(),
    (window.lineChart = new Chart(ctxLine, {
      type: "line",
      data: {
        labels: ["-6", "-5", "-4", "-3", "-2", "-1", "Hoje"],
        datasets: [
          {
            label: "Tarefas Concluídas",
            data: last7,
            borderColor: "#55efc4",
            fill: !1,
          },
        ],
      },
      options: { responsive: !0 },
    })),
    (window.barChart = new Chart(ctxBar, {
      type: "bar",
      data: {
        labels: ["-5", "-4", "-3", "-2", "-1", "Mês Atual"],
        datasets: [
          {
            label: "Tarefas Concluídas",
            data: last6,
            backgroundColor: "#55efc4",
          },
        ],
      },
      options: { responsive: !0 },
    }));
}
applyFilter.addEventListener("click", () => {
  renderReports(filterTasks(tasks));
}),
  document
    .getElementById("exportPdfBtn")
    .addEventListener("click", async () => {
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF();
      await html2canvas(document.getElementById("reportArea")).then(
        (canvas) => {
          const img = canvas.toDataURL("image/png");
          pdf.addImage(img, "PNG", 10, 10, 190, 0);
        }
      ),
        pdf.save(`relatorio-${loggedUser}.pdf`);
    }),
  document.getElementById("exportCsvBtn").addEventListener("click", () => {
    const f = filterTasks(tasks);
    if (0 === f.length) return alert("Nenhuma tarefa para exportar.");
    let csv = "Tarefa,Status,Criada em\n";
    f.forEach((t) => {
      csv += `"${t.text}","${t.completed ? "Concluída" : "Pendente"}","${
        t.createdAt ? formatDate(t.createdAt) : "-"
      }"\n`;
    });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" }),
      url = URL.createObjectURL(blob),
      a = document.createElement("a");
    (a.href = url),
      (a.download = `tarefas-${loggedUser}.csv`),
      a.click(),
      URL.revokeObjectURL(url);
  }),
  renderReports();
