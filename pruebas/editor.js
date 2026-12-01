
const RegistroClinico = require("../src/RegistroClinico");
const Editor = require("../src/Editor");

const registro = new RegistroClinico();
const editor = new Editor(registro);

const A = {
  fecha: "01/11",
  motivo: "Vacunación",
  veterinario: "Dra. Ríos",
  costo: 85000
};

const B = {
  fecha: "02/11",
  motivo: "Control",
  veterinario: "Dr. Gómez",
  costo: 40000
};

const C = {
  fecha: "03/11",
  motivo: "Revisión",
  veterinario: "Dra. Ríos",
  costo: 50000
};

// Mostrar el historial y las dos pilas
function mostrarEstado(paso) {
  const historial = registro.obtenerHistorial("Lola");

  console.log("\n" + paso);

  console.log(
    "Historial:",
    historial === null
      ? []
      : historial.aArreglo().map((atencion) => atencion.motivo)
  );

  console.log(
    "Deshacer:",
    obtenerAcciones(editor.pilaDeshacer)
  );

  console.log(
    "Rehacer:",
    obtenerAcciones(editor.pilaRehacer)
  );
}

// Obtener las acciones de una pila sin modificarla
function obtenerAcciones(pila) {
  const acciones = [];
  let actual = pila.tope;

  while (actual !== null) {
    acciones.push(
      actual.dato.tipo + " " + actual.dato.atencion.motivo
    );

    actual = actual.siguiente;
  }

  return acciones;
}

// 1. Agregar A
editor.agregar("Lola", A);
mostrarEstado("1. Agregar A");

// 2. Agregar B
editor.agregar("Lola", B);
mostrarEstado("2. Agregar B");

// 3. Eliminar A
editor.eliminar("Lola", (atencion) => atencion === A);
mostrarEstado("3. Eliminar A");

// 4. Deshacer
editor.deshacer();
mostrarEstado("4. Deshacer");

// 5. Deshacer
editor.deshacer();
mostrarEstado("5. Deshacer");

// 6. Rehacer
editor.rehacer();
mostrarEstado("6. Rehacer");

// 7. Agregar C
editor.agregar("Lola", C);
mostrarEstado("7. Agregar C");

// 8. Rehacer
editor.rehacer();
mostrarEstado("8. Rehacer");

// Verificar el resultado final
const historialFinal = registro.obtenerHistorial("Lola");

if (
  historialFinal.aArreglo().length === 3 &&
  historialFinal.aArreglo()[0] === A &&
  historialFinal.aArreglo()[1] === B &&
  historialFinal.aArreglo()[2] === C &&
  editor.pilaRehacer.estaVacia()
) {
  console.log("\nTodas las comprobaciones fueron exitosas.");
} else {
  console.log("\nHay un error en el resultado final.");
}
