// Ejercicio 2: Revertir y Encontrar
// Dado un array de palabras, usa reverse() para invertir el orden de los elementos. Luego, usa find()
// para encontrar la primera palabra que tiene más de 3 caracteres.

const array = ['uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez'];
array.reverse();
console.log(array);
const find = array.find(word => word.lenght > 3);
console.log(find);