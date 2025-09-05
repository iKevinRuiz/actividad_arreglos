const fs = require("fs");
const ruta = "usuarios.json";

// Crear archivo con datos iniciales
function crearArchivo() {
  const usuarios = [
    { id: 1, nombre: "Kevin" },
    { id: 2, nombre: "Stiven" }
  ];
  fs.writeFileSync(ruta, JSON.stringify(usuarios, null, 2));
  console.log("Archivo creado con usuarios iniciales.");
}

// Leer archivo
function leerArchivo() {
  const data = fs.readFileSync(ruta, "utf8");
  const usuarios = JSON.parse(data);
  console.log("Usuarios en archivo:", usuarios);
  return usuarios;
}

// Actualizar usuario por id
function actualizarUsuario(id, nuevoNombre) {
  const usuarios = leerArchivo();
  const actualizados = usuarios.map(u =>
    u.id === id ? { ...u, nombre: nuevoNombre } : u
  );
  fs.writeFileSync(ruta, JSON.stringify(actualizados, null, 2));
  console.log(`Usuario con id ${id} actualizado.`);
}

// Eliminar usuario por id
function eliminarUsuario(id) {
  const usuarios = leerArchivo();
  const filtrados = usuarios.filter(u => u.id !== id);
  fs.writeFileSync(ruta, JSON.stringify(filtrados, null, 2));
  console.log(`Usuario con id ${id} eliminado.`);
}

// DEMO
crearArchivo();                          // crea archivo con Kevin y Stiven
leerArchivo();                           // muestra ambos
actualizarUsuario(2, "Arboleda Ruiz");   // cambia Stiven → Arboleda Ruiz
leerArchivo();                           // muestra Kevin y Arboleda Ruiz
eliminarUsuario(1);                      // elimina a Kevin
leerArchivo();                           // muestra solo Arboleda Ruiz
