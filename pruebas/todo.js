// pruebas/todo.js
const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");
const { catalogo } = require("../src/dominio/catalogo");

let fallas = 0;

function probar(nombre, fn) {
  try {
    fn();
    console.log(`OK    - ${nombre}`);
  } catch (err) {
    fallas++;
    console.log(`FALLA - ${nombre}: ${err.message}`);
  }
}

function assertEq(actual, esperado, msg) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(esperado);
  if (a !== e) {
    throw new Error(`${msg || "No coincide"} (esperado ${e}, obtenido ${a})`);
  }
}

// Nodo
probar("Nodo: caso normal", () => {
  const n = new Nodo("A");
  assertEq(n.dato, "A");
  assertEq(n.siguiente, null);
});
probar("Nodo: caso borde (dato undefined/null)", () => {
  const n = new Nodo(null);
  assertEq(n.dato, null);
});

// ListaEnlazada
probar("ListaEnlazada: normal (agregar, tamaño, recursivo)", () => {
  const l = new ListaEnlazada();
  l.agregarAlFinal({ costo: 100 });
  l.agregarAlFinal({ costo: 200 });
  assertEq(l.obtenerTamanio(), 2);
  assertEq(l.tamanioRecursivo(), 2);
  assertEq(l.costoTotalRecursivo(), 300);
});
probar("ListaEnlazada: borde (vacía)", () => {
  const l = new ListaEnlazada();
  assertEq(l.estaVacia(), true);
  assertEq(l.tamanioRecursivo(), 0);
  assertEq(l.costoTotalRecursivo(), 0);
  assertEq(l.buscar(() => true), null);
});

// Cola
probar("Cola: normal (FIFO)", () => {
  const c = new Cola();
  c.encolar("Toby");
  c.encolar("Luna");
  assertEq(c.desencolar(), "Toby");
  assertEq(c.desencolar(), "Luna");
});
probar("Cola: borde (desencolar vacía)", () => {
  const c = new Cola();
  assertEq(c.desencolar(), null);
});

// Pila
probar("Pila: normal (LIFO)", () => {
  const p = new Pila();
  p.apilar("A");
  p.apilar("B");
  assertEq(p.desapilar(), "B");
});
probar("Pila: borde (desapilar vacía)", () => {
  const p = new Pila();
  assertEq(p.desapilar(), null);
});

// RegistroClinico
probar("RegistroClinico: normal", () => {
  const r = new RegistroClinico();
  r.registrarAtencion("Lola", { tipo: "Vacuna", costo: 45000 });
  assertEq(r.obtenerHistorial("Lola").obtenerTamanio(), 1);
});
probar("RegistroClinico: borde (mascota sin historial)", () => {
  const r = new RegistroClinico();
  assertEq(r.obtenerHistorial("Fantasma"), null);
});

// Recepcion
probar("Recepcion: normal (urgencia antes que general)", () => {
  const rec = new Recepcion();
  rec.registrarLlegada({ mascota: "Max", tipo: "General" });
  rec.registrarLlegada({ mascota: "Luna", tipo: "Urgencia" });
  assertEq(rec.llamarSiguiente().mascota, "Luna");
});
probar("Recepcion: borde (sin pacientes)", () => {
  const rec = new Recepcion();
  assertEq(rec.llamarSiguiente(), null);
});

// Editor
probar("Editor: normal (deshacer y rehacer)", () => {
  const r = new RegistroClinico();
  const ed = new Editor(r);
  ed.agregarAtencion("Lola", { tipo: "Consulta", costo: 60000 });
  ed.deshacer();
  assertEq(r.obtenerHistorial("Lola").obtenerTamanio(), 0);
  ed.rehacer();
  assertEq(r.obtenerHistorial("Lola").obtenerTamanio(), 1);
});
probar("Editor: borde (deshacer con pila vacía)", () => {
  const r = new RegistroClinico();
  const ed = new Editor(r);
  assertEq(ed.deshacer(), null);
});

// Catalogo
probar("Catalogo: normal (raíz y subcategorías)", () => {
  assertEq(catalogo.nombre, "Patitas");
  assertEq(Array.isArray(catalogo.subcategorias), true);
});
probar("Catalogo: borde (categoría hoja sin subcategorías)", () => {
  const vacunas = catalogo.subcategorias.find((c) => c.nombre === "Vacunas");
  assertEq(vacunas.subcategorias.length, 0);
});

console.log(`\nResumen: ${fallas === 0 ? "TODAS OK" : `${fallas} FALLA(S)`}`);
process.exit(fallas === 0 ? 0 : 1);