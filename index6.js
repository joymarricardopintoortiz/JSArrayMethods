// Ejercicio 6: Buscar y Reemplazar
// Dado un array de nombres, usa indexOf() para encontrar el índice de un nombre específico. Si el
// nombre existe, usa fill() para reemplazarlo por otro nombre en ese índice.

const nombres = ["Ana", "Luis", "María", "Pedro", "Juan"];
const nombreBuscado = "María";
const nuevoNombre = "Daniela";
const indice = nombres.indexOf(nombreBuscado);

if (indice !== -1) {
    nombres.fill(nuevoNombre, indice, indice + 1);
    console.log(`El nombre "${nombreBuscado}" fue reemplazado por "${nuevoNombre}".`);
} else {
    console.log(`El nombre "${nombreBuscado}" no existe en el array.`);
}

console.log("Array final:", nombres);