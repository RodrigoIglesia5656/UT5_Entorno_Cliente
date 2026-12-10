
document.getElementById("mostrar").addEventListener("click", function () {
    let nombre = document.getElementById("nombre").value;
    let mayusculas = nombre.toUpperCase();

    /*document.getElementById("resultado").innerHTML = "Nombre: " + nombre;*/
    document.getElementById("resultado").innerHTML = "Nombre: " + mayusculas;
});