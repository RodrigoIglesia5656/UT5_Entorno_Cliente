import { Coche } from "./coche.js";
import { coches } from "./datos.js";
import { validarMatricula, validarKilometros, validarAnio, validarDNI, validarVacio } from "./validaciones.js";
import { mostrarValidacion, cargarModelos, mostrarCoches, cambiarVisibilidad, actualizarEstadisticas } from "./ui.js";

const form = document.getElementById("form-coche");
const matricula = document.getElementById("matricula");
const marca = document.getElementById("marca");
const modelo = document.getElementById("modelo");
const color = document.getElementById("color");
const anio = document.getElementById("anio");
const kilometros = document.getElementById("kilometros");
const dni = document.getElementById("dni");

const btnTotal = document.getElementById("btn-total");
const btnMaxKm = document.getElementById("btn-max-km");
const btnAgrupar = document.getElementById("btn-agrupar");
const infoTotal = document.getElementById("info-total");
const infoMaxKm = document.getElementById("info-max-km");
const infoAgrupados = document.getElementById("info-agrupados");

// Funciones de validación de cada campo
function checkMatricula() {
  let ok = validarMatricula(matricula.value);
  mostrarValidacion(matricula, document.getElementById("error-matricula"), ok, "4 números y 3 consonantes mayúsculas (ej. 1234BCD)");
  return ok;
}

function checkMarca() {
  let ok = validarVacio(marca.value);
  mostrarValidacion(marca, document.getElementById("error-marca"), ok, "Selecciona una marca");
  return ok;
}

function checkModelo() {
  let ok = validarVacio(modelo.value);
  mostrarValidacion(modelo, document.getElementById("error-modelo"), ok, "Selecciona un modelo");
  return ok;
}

function checkColor() {
  let ok = validarVacio(color.value);
  mostrarValidacion(color, document.getElementById("error-color"), ok, "Introduce un color");
  return ok;
}

function checkAnio() {
  let ok = validarAnio(anio.value);
  mostrarValidacion(anio, document.getElementById("error-anio"), ok, "Año entre 1950 y el actual");
  return ok;
}

function checkKm() {
  let ok = validarKilometros(kilometros.value);
  mostrarValidacion(kilometros, document.getElementById("error-kilometros"), ok, "Introduce un número positivo");
  return ok;
}

function checkDni() {
  let ok = validarDNI(dni.value);
  mostrarValidacion(dni, document.getElementById("error-dni"), ok, "8 números y letra de control válida");
  return ok;
}

// Función para registrar el coche al enviar el formulario
function registrarCoche(recarga) {
  recarga.preventDefault();

  let v1 = checkMatricula();
  let v2 = checkMarca();
  let v3 = checkModelo();
  let v4 = checkColor();
  let v5 = checkAnio();
  let v6 = checkKm();
  let v7 = checkDni();

  if (!v1 || !v2 || !v3 || !v4 || !v5 || !v6 || !v7) {
    return;
  }

  let nuevoCoche = new Coche(
    matricula.value,
    marca.value,
    modelo.value,
    color.value.trim(),
    Number(anio.value),
    Number(kilometros.value),
    dni.value.toUpperCase()
  );

  coches.push(nuevoCoche);
  mostrarCoches(coches);
  actualizarEstadisticas(coches);
  
  form.reset();
  cargarModelos();
  let campos = [matricula, marca, modelo, color, anio, kilometros, dni];
  for (let i = 0; i < campos.length; i++) {
    campos[i].classList.remove("valido", "invalido");
  }
}

// Funciones para los botones de estadísticas
function verTotal() {
  actualizarEstadisticas(coches);
  cambiarVisibilidad(infoTotal, btnTotal, "Mostrar total de coches", "Ocultar total de coches");
}

function verMaxKm() {
  actualizarEstadisticas(coches);
  cambiarVisibilidad(infoMaxKm, btnMaxKm, "Mostrar coche con más km", "Ocultar coche con más km");
}

function verAgrupados() {
  actualizarEstadisticas(coches);
  cambiarVisibilidad(infoAgrupados, btnAgrupar, "Mostrar coches agrupados por marca", "Ocultar coches agrupados por marca");
}

// Asignación de eventos (todos con funciones con nombre)
matricula.addEventListener("input", checkMatricula);
color.addEventListener("input", checkColor);
anio.addEventListener("input", checkAnio);
kilometros.addEventListener("input", checkKm);
dni.addEventListener("input", checkDni);

marca.addEventListener("change", checkMarca);
marca.addEventListener("change", cargarModelos);
modelo.addEventListener("change", checkModelo);

form.addEventListener("submit", registrarCoche);

btnTotal.addEventListener("click", verTotal);
btnMaxKm.addEventListener("click", verMaxKm);
btnAgrupar.addEventListener("click", verAgrupados);