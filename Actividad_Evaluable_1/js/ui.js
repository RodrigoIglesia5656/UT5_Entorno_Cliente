import { Seat, Toyota, Renault } from "./datos.js";

// Pinta el fondo de verde o rojo y muestra el error si es necesario
export function mostrarValidacion(campo, mensajeError, esValido, mensaje) {
  if (esValido) {
    campo.classList.remove("invalido");
    campo.classList.add("valido");
    mensajeError.innerHTML = "";
  } else {
    campo.classList.remove("valido");
    campo.classList.add("invalido");
    mensajeError.innerHTML = mensaje;
  }
}

export function cargarModelos() {
  const marca = document.getElementById("marca").value;
  const selectModelo = document.getElementById("modelo");
  document.getElementById("error-modelo").innerHTML = "";
  selectModelo.innerHTML = "";

  let lista = [];
  if (marca === "Seat") {
    lista = Seat;
  } else if (marca === "Toyota") {
    lista = Toyota;
  } else if (marca === "Renault") {
    lista = Renault;
  } else {
    selectModelo.disabled = true;
    let opcionDefecto = document.createElement("option");
    opcionDefecto.value = "";
    opcionDefecto.innerHTML = "-- Selecciona primero una marca --";
    selectModelo.appendChild(opcionDefecto);
    selectModelo.classList.remove("valido", "invalido");
    return;
  }

  selectModelo.disabled = false;

  let opcionInicial = document.createElement("option");
  opcionInicial.value = "";
  opcionInicial.innerHTML = "-- Selecciona un modelo --";
  selectModelo.appendChild(opcionInicial);

  for (let i = 0; i < lista.length; i++) {
    let opcion = document.createElement("option");
    opcion.value = lista[i];
    opcion.innerHTML = lista[i];
    selectModelo.appendChild(opcion);
  }
}
// Pinta cada coche dentro de #lista-coches creando un div por tarjeta
export function mostrarCoches(coches) {
  const contenedor = document.getElementById("lista-coches");
  contenedor.innerHTML = "";

  for (let i = 0; i < coches.length; i++) {
    let c = coches[i];
    let tarjeta = document.createElement("div");
    tarjeta.className = "tarjeta-coche";
    tarjeta.innerHTML =
      "<p><strong>" + c.marca + " " + c.modelo + "</strong> (" + c.matricula + ")</p>" +
      "<p>Color: " + c.color + " | Año: " + c.anio + " | Kilómetros: " + c.kilometros + " km</p>" +
      "<p>DNI Propietario: " + c.dni + "</p>";
    contenedor.appendChild(tarjeta);
  }
}

// Muestra u oculta un panel usando la clase .oculto del css
export function cambiarVisibilidad(panel, boton, textoMostrar, textoOcultar) {
  if (panel.classList.contains("oculto")) {
    panel.classList.remove("oculto");
    boton.innerHTML = textoOcultar;
  } else {
    panel.classList.add("oculto");
    boton.innerHTML = textoMostrar;
  }
}

// Calcula y rellena las 3 estadísticas solicitadas
export function actualizarEstadisticas(coches) {
  const infoTotal = document.getElementById("info-total");
  const infoMaxKm = document.getElementById("info-max-km");
  const infoAgrupados = document.getElementById("info-agrupados");

  infoTotal.innerHTML = "<p><strong>Total de coches registrados:</strong> " + coches.length + "</p>";

  if (coches.length === 0) {
    infoMaxKm.innerHTML = "<p>No hay coches registrados.</p>";
    infoAgrupados.innerHTML = "<p>No hay coches registrados.</p>";
    return;
  }

  // Coche con más kilómetros
  let max = coches[0];
  for (let i = 1; i < coches.length; i++) {
    if (coches[i].kilometros > max.kilometros) {
      max = coches[i];
    }
  }
  infoMaxKm.innerHTML =
    "<p><strong>Coche con más km:</strong> " +
    max.marca + " " + max.modelo + " (" + max.matricula + ") - " + max.kilometros + " km</p>";

  // Agrupados por marca
  let marcas = ["Seat", "Toyota", "Renault"];
  infoAgrupados.innerHTML = "<p><strong>Coches por marca:</strong></p>";
  let listaUl = document.createElement("ul");

  for (let i = 0; i < marcas.length; i++) {
    let textoMarca = "";
    for (let j = 0; j < coches.length; j++) {
      if (coches[j].marca === marcas[i]) {
        textoMarca += coches[j].modelo + " (" + coches[j].matricula + ") ";
      }
    }
    if (textoMarca !== "") {
      let itemLi = document.createElement("li");
      itemLi.innerHTML = "<strong>" + marcas[i] + ":</strong> " + textoMarca;
      listaUl.appendChild(itemLi);
    }
  }

  infoAgrupados.appendChild(listaUl);
}