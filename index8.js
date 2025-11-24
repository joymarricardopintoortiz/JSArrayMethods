// Ejercicio 8: Sumar y Comprobar
// Dado un array de números, usa reduce() para obtener la suma total de todos los números. Luego,
// usa every() para comprobar si todos los números en el array son mayores a 0.

const array = [1, 2, 3, 4, 5];
const reduced = array.reduce((total, current) => total + current);
console.log(reduced);
const every = array.every((number => number > 0));
console.log(every);