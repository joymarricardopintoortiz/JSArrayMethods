// Ejercicio 3: Ordenar y Verificar
// Dado un array de objetos donde cada objeto tiene una propiedad edad, usa sort() para ordenar los
// objetos de menor a mayor edad. Luego, usa some() para verificar si existe al menos una persona
// mayor de 18 años.

const personas = [
    { nombre: "Ana", edad: 17 },
    { nombre: "Luis", edad: 22 },
    { nombre: "María", edad: 15 },
    { nombre: "Pedro", edad: 30 }
];

const ordenado = personas.sort((a, b) => a.edad - b.edad);
console.log("Ordenado por edad (menor a mayor):");
console.log(ordenado);

const hayMayorDe18 = personas.some(persona => persona.edad > 18);
console.log("¿Existe alguien mayor de 18?:", hayMayorDe18);