const botao = document.getElementById("btn-tema");

function aplicarTema(tema) {
  document.documentElement.setAttribute("data-theme", tema);
  botao.textContent = tema === "dark" ? "☀️" : "🌙";
}

aplicarTema(localStorage.getItem("tema") === "dark" ? "dark" : "light");

botao.addEventListener("click", () => {
  const atual = document.documentElement.getAttribute("data-theme");
  const novo = atual === "dark" ? "light" : "dark";
  localStorage.setItem("tema", novo);
  aplicarTema(novo);
});
