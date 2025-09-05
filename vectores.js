// Crear un vector
const numeros = [3, 1, 4, 1, 5, 9];

// Recorrer vector
console.log("Recorrido del vector:");
numeros.forEach((n, i) => {
  console.log(`Posición ${i}: ${n}`);
});

// Sumar todos los elementos
const suma = numeros.reduce((acc, val) => acc + val, 0);
console.log("\nSuma total:", suma);

// Ordenar de menor a mayor
const ordenado = [...numeros].sort((a, b) => a - b);
console.log("Vector ordenado:", ordenado);

// Buscar el máximo
const max = Math.max(...numeros);
console.log("Número máximo:", max);
