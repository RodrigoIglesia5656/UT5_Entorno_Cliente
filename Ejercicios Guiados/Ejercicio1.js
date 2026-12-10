let div = document.getElementById("ejercicio-contenedor");

window.onload = function () {
  document.getElementById("boton").addEventListener("click", function () {
    alert("Botón pulsado");
    console.log("Botón pulsado");
    div.innerHTML += "<h2> Boton pulsado" + "</h2>"
  });
};
