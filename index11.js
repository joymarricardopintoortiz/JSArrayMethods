// Ejercicio 11: Transformación y Búsqueda
// Dado un array de nombres, crea un nuevo array donde todos los nombres estén en mayúsculas.
// Luego, encuentra el primer nombre que tenga más de 6 caracteres.

const nombres = ['JOYMAR', 'MATHIA', 'WILLIAM', 'JULIAN', 'SANTIAGO'];
const result = nombres.map((name) => name.toUpperCase());
const index = result.findIndex((name) => name.length > 6);
console.log(result);
console.log(index);