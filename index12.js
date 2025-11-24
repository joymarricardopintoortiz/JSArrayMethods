// Ejercicio 12: Ordenar y Modificar
// Dado un array de edades, ordénalas de mayor a menor. Después, elimina el elemento más joven y
// agrega una nueva edad al final del array.

const edades = [25, 30, 18, 35, 28];
const sorted = edades.sort((a, b) => b - a);
console.log(sorted);
const oldest = sorted.shift();
console.log(oldest);
const newest = sorted.pop();
console.log(newest);