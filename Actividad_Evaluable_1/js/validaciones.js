import { LETRAS_DNI } from "./datos.js";
gggggggggggggggggggggggggggg

//Validamos la matricula
export const validarMatricula = (matricula) => {
  const regexMatricula = /^[0-9]{4}[BCDFGHJKLMNPQRSTVWXYZ]{3}$/;
  return regexMatricula.test(matricula);
};

// Validamos si los km son numero positivo
export function validarKilometros(km) {
  const valorLimpio = String(km).trim();
  const numero = Number(valorLimpio);

  if (valorLimpio === "" || isNaN(numero) || numero < 0) {
    return false;
  }
  return true;
};

// Validamos el año (entre 1950 y el año actual)
export const validarAnio = (anio) => {
  const anioActual = new Date().getFullYear();
  const valorLimpio = String(anio).trim();
  const numero = Number(valorLimpio);

  if (valorLimpio === "" || isNaN(numero)) {
    return false;
  }

  //Comprobamos que no haya decimales
  if (numero % 1 !== 0) {
    return false;
  }
  if (numero < 1950 || numero > anioActual) {
    return false;
  }
  return true;
};

// Calculamos la letra del DNI
export const calcularLetraDNI = (numeroDNI) => {
  const resto = Number(numeroDNI) % 23;
  return LETRAS_DNI.charAt(resto);
};

//Comprobamos el formato y la letra del DNI
export const validarDNI = (dni) => {
  const regexDNI = /^\d{8}[A-Za-z]$/;
  if (!regexDNI.test(dni)) {
    return false;
  }
  //Aqui vamos a juntar los 8 primeros numeros con el bulce for
  // y luego cogeremos la letra de la posición 8
  let numero = "";
  for (let i = 0; i < 8; i++) {
    numero = numero + dni[i];
  }
  const letraIntroducida = dni[8].toUpperCase();
  const letraCalculada = calcularLetraDNI(numero);

  if (letraIntroducida !== letraCalculada) {
    return false;
  }
  return true;
};

// Comprobamos que el campo Obligatorio sea rellenado
export function validarCampoObligatorio(valor) {
  if (String(valor).trim() === "") {
    return false;
  }
  return true;
};