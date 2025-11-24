// Ejercicio 13: Comprobación y Filtrado
// Dado un array de números, verifica si todos los números son positivos. Luego, crea un nuevo array
// que contenga solo los números pares de la lista original.

const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const isPositive = array.every((number) => number > 0);
console.log(isPositive);
const filtered = array.filter((number) => number % 2 === 0);
console.log(filtered);