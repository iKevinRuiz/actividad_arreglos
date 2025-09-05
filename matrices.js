// Crear matriz 3x3
const matriz = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

// Mostrar la matriz
console.log("Matriz completa:");
console.log(matriz);

// Recorrer filas y columnas
console.log("\nRecorrido de la matriz:");
for (let i = 0; i < matriz.length; i++) {
  for (let j = 0; j < matriz[i].length; j++) {
    console.log(`Fila ${i}, Columna ${j}: ${matriz[i][j]}`);
  }
}

// Sumar cada fila
const sumaFilas = matriz.map(fila => fila.reduce((a, b) => a + b, 0));
console.log("\nSuma por fila:", sumaFilas);

// Transponer matriz
const transpuesta = matriz[0].map((_, col) => matriz.map(row => row[col]));
console.log("Matriz transpuesta:");
console.log(transpuesta);
