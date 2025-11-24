// Ejercicio 14: Suma y Verificación
// Dado un array de precios, suma todos los valores y verifica si la suma total es mayor que 500. Si lo
// es, crea un nuevo array con los precios que sean menores a 100.

const precios = [50, 120, 80, 200, 60, 110];

const sumaTotal = precios.reduce((acum, precio) => acum + precio, 0);
console.log("Suma total:", sumaTotal);

if (sumaTotal > 500) {

    const menoresA100 = precios.filter(precio => precio < 100);

    console.log("La suma es mayor a 500.");
    console.log("Precios menores a 100:", menoresA100);

} else {
    console.log("La suma NO supera los 500. No se crea el nuevo array.");
}