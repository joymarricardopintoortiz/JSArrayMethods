// Ejercicio 1: Transformar y Filtrar
// Dado un array de números, usa map() para crear un nuevo array donde cada número se multiplica
// por 3. Luego, usa filter() para obtener solo los números mayores a 10 en el nuevo array.

const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const mapped = array.map(num => num * 3);
const filtered = mapped.filter(num => num > 10);

console.log(filtered);