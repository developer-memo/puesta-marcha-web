const btnModo = document.getElementById("btnModo");
const btnMensaje = document.getElementById("btnMensaje");
const mensajeHosting = document.getElementById("mensajeHosting");

btnModo.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    btnModo.textContent = "Modo claro";
  } else {
    btnModo.textContent = "Modo oscuro";
  }
});

btnMensaje.addEventListener("click", () => {
  mensajeHosting.textContent =
    "GitHub Pages es la mejor opción para este proyecto porque permite publicar sitios estáticos gratis, de forma rápida y sencilla.";
});