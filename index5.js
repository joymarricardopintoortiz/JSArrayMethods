// Ejercicio 5: Eliminar y Agregar Elementos
// Dado un array de números, usa shift() para eliminar el primer número y unshift() para agregar un
// número al principio del array. Luego, usa push() para agregar un número al final del array.

const numeros = [30, 40, 50, 60];

const eliminado = numeros.shift();
console.log("Número eliminado con shift:", eliminado);
console.log("Array después de shift:", numeros);

numeros.unshift(10);
console.log("Array después de unshift:", numeros);

numeros.push(100);
console.log("Array después de push:", numeros);