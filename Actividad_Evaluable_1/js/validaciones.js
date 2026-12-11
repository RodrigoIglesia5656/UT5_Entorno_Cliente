import { LETRAS_DNI } from "./datos.js";

export function validarMatricula(matricula) {
  const regex = /^[0-9]{4}[BCDFGHJKLMNPQRSTVWXYZ]{3}$/;
  return regex.test(matricula);
}

export function validarKilometros(km) {
  if (km.trim() === "" || isNaN(Number(km)) || Number(km) < 0) {
    return false;
  }
  return true;
}

export function validarAnio(anio) {
  const anioActual = new Date().getFullYear();
  const num = Number(anio);

  if (anio.trim() === "" || isNaN(num) || num % 1 !== 0) {
    return false;
  }
  if (num < 1950 || num > anioActual) {
    return false;
  }
  return true;
}

export function calcularLetraDNI(numero) {
  const resto = Number(numero) % 23;
  return LETRAS_DNI[resto];
}

export function validarDNI(dni) {
  const regex = /^[0-9]{8}[A-Za-z]$/;
  if (!regex.test(dni)) {
    return false;
  }
  
  let numeros = "";
  for (let i = 0; i < 8; i++) {
    numeros = numeros + dni[i];
  }

  const letraUsuario = dni[8].toUpperCase();
  const letraReal = calcularLetraDNI(numeros);

  return letraUsuario === letraReal;
}

export function validarVacio(valor) {
  return valor.trim() !== "";
}