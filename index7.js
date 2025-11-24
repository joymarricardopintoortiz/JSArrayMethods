// Ejercicio 7: Unir y Filtrar
// Dado un array de strings, usa join() para concatenar todos los elementos en una sola cadena,
// separándolos con una coma. Luego, usa filter() para obtener todos los elementos que contienen la
// letra "a".

const array = ['manzana', 'banana', 'cherry', 'durazno', 'elderberry'];
console.log(array.join(', '));
const filtered = array.filter((fruit) => fruit.includes('a'));
console.log(filtered);