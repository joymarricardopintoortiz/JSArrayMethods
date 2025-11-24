// Ejercicio 10: Transformar y Verificar
// Dado un array de números, usa map() para crear un nuevo array donde cada número se divide
// entre 2. Luego, usa includes() para verificar si el número 5 está en el array resultante.

const array = [22, 33, 44, 55, 66];
const result = array.map((number) => number / 2);
const includes = result.includes(5);
console.log(result);
console.log(includes);