let parrafo = document.getElementById("resultado");

document.getElementById("nombre").addEventListener("change", function () {
    let mayusculas = this.value.toUpperCase();
    parrafo.innerHTML += "<h2>Nuevo valor introducido: " + this.value + "</h2>";
    parrafo.innerHTML += "<h3>Nuevo valor introducido: " + mayusculas + "</h3>";
});

document.getElementById("nombre").addEventListener("input", function () {
    
    parrafo.innerHTML += "<h2>Nuevo valor introducido: " + this.value + "</h2>";
});

