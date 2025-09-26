// читаем сохранённые настройки
const savedTheme = localStorage.getItem("theme");
const savedFont = localStorage.getItem("fontSize");

if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);
if (savedFont) document.documentElement.style.setProperty("--fs", savedFont + "px");

// кнопки темы
document.getElementById("theme-light").onclick = () => setTheme("light");
document.getElementById("theme-dark").onclick = () => setTheme("dark");
document.getElementById("theme-high").onclick = () => setTheme("high");

// кнопки размера
document.getElementById("font-inc").onclick = () => changeFont(2);
document.getElementById("font-dec").onclick = () => changeFont(-2);

function setTheme(theme) {
  if (theme === "light") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
}

function changeFont(delta) {
  let current = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--fs"));
  let newSize = Math.min(Math.max(current + delta, 14), 28); // 14–28px
  document.documentElement.style.setProperty("--fs", newSize + "px");
  localStorage.setItem("fontSize", newSize);
}
