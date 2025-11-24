// Ejercicio 9: Buscar Ítems con Condición
// Dado un array de objetos, donde cada objeto tiene una propiedad precio, usa findIndex() para
// encontrar el índice del primer objeto cuyo precio sea mayor a 100.

const productos = [
    {nombre: 'Mouse', precio: 40},
    {nombre: 'Teclado', precio: 80},
    {nombre: 'Audifonos', precio: 120},
    {nombre: 'Monitor', precio: 350},
];

const indexMayor100 = productos.findIndex(item => item.precio > 100);

console.log('Indice del primer producto con precio > 100:', indexMayor100);
console.log('Producto encontrado:', productos[indexMayor100]);