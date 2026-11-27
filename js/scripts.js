document.getElementById("formulario-mensaje").addEventListener("submit", function(e) {
  e.preventDefault(); // esto es lo que te falta, sin esto se recarga la página

  let mensaje = document.getElementById("mensaje").value;
  let numero = "5215637870698"; // <-- AQUÍ PON TU NÚMERO CON 52 + 1 + TU NÚMERO, SIN + NI ESPACIOS

  let url = "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensaje);
  window.open(url, "_blank");
});