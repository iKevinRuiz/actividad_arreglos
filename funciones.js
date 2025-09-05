// Función para obtener máximo de un vector
function maximo(vector) {
  return vector.reduce((m, x) => (x > m ? x : m), vector[0]);
}

// Función para calcular promedio
function promedio(vector) {
  const suma = vector.reduce((acc, x) => acc + x, 0);
  return suma / vector.length;
}

// Función para mostrar vector
function mostrar(vector) {
  console.log("Vector:", vector.join(", "));
}

// Ejemplo de uso
const datos = [10, 20, 30, 40, 50];
mostrar(datos);
console.log("Máximo:", maximo(datos));
console.log("Promedio:", promedio(datos));
