import { createRequire } from "module";

const require = createRequire(import.meta.url);
const RegistroClinico = require("../src/RegistroClinico.js");
const ListaEnlazada = require("../src/ListaEnlazada.js");

const registroClinico = new RegistroClinico();

// Si tu clase ya tiene un método para registrar atenciones, úsalo aquí.
// Ejemplo genérico (ajusta el nombre del método si en tu clase se llama distinto):
const datosIniciales = {
  Lola: [
    { tipo: "Consulta general", costo: 60000 },
    { tipo: "Vacunación", costo: 45000 }
  ],
  Toby: [
    { tipo: "Consulta general", costo: 60000 },
    { tipo: "Limpieza dental", costo: 150000 }
  ],
  Mía: [
    { tipo: "Vacunación", costo: 85000 }
  ]
};

for (const [mascota, atenciones] of Object.entries(datosIniciales)) {
  for (const atencion of atenciones) {
    if (typeof registroClinico.registrarAtencion === "function") {
      registroClinico.registrarAtencion(mascota, atencion);
    }
  }
}

function costoTotalIterativo(lista) {
  let total = 0;
  lista.recorrer((dato) => {
    total += Number(dato?.costo ?? 0);
  });
  return total;
}

for (const mascota of ["Lola", "Toby", "Mía"]) {
  const historial =
    typeof registroClinico.obtenerHistorial === "function"
      ? registroClinico.obtenerHistorial(mascota)
      : registroClinico.historiales?.[mascota];

  if (!historial) {
    console.log(`${mascota}: no se encontró historial (revisa el nombre del método/propiedad en RegistroClinico)`);
    continue;
  }

  const mismoTamanio = historial.tamanioRecursivo() === historial.obtenerTamanio();
  const mismoCosto = historial.costoTotalRecursivo() === costoTotalIterativo(historial);

  const cond = (atencion) => atencion.tipo === "Vacunación";
  const mismaBusqueda =
    JSON.stringify(historial.buscarRecursivo(cond)) ===
    JSON.stringify(historial.buscar(cond));

  console.log(`${mascota}:`, { mismoTamanio, mismoCosto, mismaBusqueda });
  console.log(`--- Historial inverso de ${mascota} ---`);
  historial.imprimirAlReves();
}

// Prueba de desbordamiento de pila con 100.000 nodos
const listaGrande = new ListaEnlazada();
for (let i = 1; i <= 100_000; i++) {
  listaGrande.agregarAlFinal({ id: i, costo: 50000 });
}

try {
  console.log("Tamaño recursivo 100k:", listaGrande.tamanioRecursivo());
} catch (error) {
  console.error("Error esperado en 100k:", error.name, "-", error.message);
}