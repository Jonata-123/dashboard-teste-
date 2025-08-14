const logoutBtn = document.getElementById("logoutBtn");
const loggedUser = localStorage.getItem("loggedIn");
if (!loggedUser) window.location.href = "index.html";
document
  .getElementById("changePasswordForm")
  .addEventListener("submit", (e) => {
    e.preventDefault();
    const p = document.getElementById("newPassword").value.trim();
    if (p) {
      let u = JSON.parse(localStorage.getItem("users"));
      u.findIndex((x) => x.username === loggedUser);
      (u[u.findIndex((x) => x.username === loggedUser)].password = p),
        localStorage.setItem("users", JSON.stringify(u)),
        alert("Senha alterada com sucesso!");
    }
  });
document.getElementById("addUserForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const u = document.getElementById("newUsername").value.trim(),
    p = document.getElementById("newUserPassword").value.trim();
  if (u && p) {
    let users = JSON.parse(localStorage.getItem("users"));
    users.some((x) => x.username === u)
      ? alert("Usuário já existe!")
      : (users.push({ username: u, password: p }),
        localStorage.setItem("users", JSON.stringify(users)),
        alert("Usuário adicionado com sucesso!"));
  }
});
document.getElementById("themeBtn").addEventListener("click", () => {
  toggleTheme();
}),
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedIn"), (window.location.href = "index.html");
  });
