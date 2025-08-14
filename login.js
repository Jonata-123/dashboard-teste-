const loginForm = document.getElementById("loginForm");
const errorMsg = document.getElementById("errorMsg");
if (!localStorage.getItem("users")) {
  localStorage.setItem(
    "users",
    JSON.stringify([{ username: "admin", password: "1234" }])
  );
}
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const u = document.getElementById("username").value.trim(),
    p = document.getElementById("password").value.trim();
  const users = JSON.parse(localStorage.getItem("users"));
  const userFound = users.find((x) => x.username === u && x.password === p);
  if (userFound) {
    localStorage.setItem("loggedIn", u);
    window.location.href = "dashboard.html";
  } else {
    errorMsg.textContent = "Usuário ou senha incorretos!";
  }
});
