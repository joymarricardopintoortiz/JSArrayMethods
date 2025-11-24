// Ejercicio 15: Extracción y Unión
// Dado un array de colores, crea una nueva lista con los primeros tres colores. Luego, crea una nueva
// lista que combine esa lista con una lista de colores secundarios.

const colores = ['rojo', 'verde', 'azul', 'naranja', 'amarillo', 'violeta'];
const primeros = colores.slice(0, 3);
const secundarios = colores.slice(3);
const combinado = primeros.concat(secundarios);
console.log(combinado);