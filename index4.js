// Ejercicio 4: Combinar Arrays
// Dado dos arrays de números, usa concat() para combinarlos en un solo array. Luego, usa reduce()
// para obtener la suma total de los elementos del array combinado.

const array1 = [1, 2, 3, 4, 5];
const array2 = [6, 7, 8, 9, 10];

const result = array1.concat(array2)
console.log('Resultado:', result);

const reduced = array1.reduce((total, current) => total + current);
console.log('Total:', reduced);