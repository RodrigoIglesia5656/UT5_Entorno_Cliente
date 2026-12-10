// Creamos un listado de modelos y marcas de cohces

  export let Seat = ["Ibiza", "León"];
  export let Toyota = ["Corolla", "Yaris"];
  export let Renault = ["Clio", "Megane"];


// Secuencia para el cálculo de la letra del DNI
export const LETRAS_DNI = "TRWAGMYFPDXBNJZSQVHLCKE";

// Array principal donde se almacenan los objetos coche
export let cochesRegistrados = [];

// Función para añadir un coche al array
export function agregarCoche (coche) {
  cochesRegistrados.push(coche);
};