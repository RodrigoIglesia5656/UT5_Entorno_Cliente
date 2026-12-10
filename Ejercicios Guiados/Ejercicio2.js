document.getElementById("texto").addEventListener("input", function () {
    let div = document.getElementById("resultado");

    let textoMayusculas = this.value.toUpperCase();
    let cantidad = this.value.length;

    if (cantidad > 0) {
        resultado.style.color = "blue";
        div.innerHTML = "Escribiendo: " + textoMayusculas + "<br>" + "Caracteres:" + cantidad;

    } else {
        resultado.style.color = "red";
        div.innerHTML = "Cuadro de texto vacio";
    }
   
});
