const themeKey = "themeMode";
function loadTheme() {
  const t = localStorage.getItem(themeKey) || "light";
  if (t === "dark") document.body.classList.add("dark");
}
function toggleTheme() {
  document.body.classList.toggle("dark");
  localStorage.setItem(
    themeKey,
    document.body.classList.contains("dark") ? "dark" : "light"
  );
}
loadTheme();
