// demo.js
const path = require("path");
const { catalogo } = require("./src/dominio/catalogo");
const RegistroClinico = require("./src/dominio/RegistroClinico");
const Recepcion = require("./src/dominio/Recepcion");
const Editor = require("./src/dominio/Editor");

function imprimirCatalogo(cat, nivel = 0) {
  const sangria = "  ".repeat(nivel);
  console.log(`${sangria}[${cat.nombre}]`);

  for (const srv of cat.servicios || []) {
    console.log(`${sangria}  - ${srv.nombre}: $${srv.precio}`);
  }
  for (const sub of cat.subcategorias || []) {
    imprimirCatalogo(sub, nivel + 1);
  }
}

function sumarPrecios(cat) {
  let total = (cat.servicios || []).reduce((acc, s) => acc + s.precio, 0);
  for (const sub of cat.subcategorias || []) {
    total += sumarPrecios(sub);
  }
  return total;
}

function buscarRuta(cat, nombre, rutaActual = []) {
  const siguienteRuta = [...rutaActual, cat.nombre];
  for (const srv of cat.servicios || []) {
    if (srv.nombre === nombre) {
      return { servicio: srv, ruta: [...siguienteRuta, srv.nombre] };
    }
  }
  for (const sub of cat.subcategorias || []) {
    const res = buscarRuta(sub, nombre, siguienteRuta);
    if (res) return res;
  }
  return null;
}

function runDemo() {
  console.log("=== MOTOR PATITAS v1.0 - DEMOSTRACIÓN ===");

  // 1. Catálogo con jerarquía
  console.log("\n1. Catálogo de servicios");
  imprimirCatalogo(catalogo);

  // 2. Simulación de la mañana con urgencias
  console.log("\n2. Simulación de la mañana (urgencias primero, 20 min c/u)");
  const recepcion = new Recepcion();
  const registro = new RegistroClinico();
  const editor = new Editor(registro);

  const llegadas = [
    { mascota: "Toby", llegada: "8:00", tipo: "General", costo: 60000 },
    { mascota: "Max", llegada: "8:05", tipo: "General", costo: 60000 },
    { mascota: "Luna", llegada: "8:10", tipo: "Urgencia", costo: 130000 },
    { mascota: "Simón", llegada: "8:20", tipo: "General", costo: 60000 },
    { mascota: "Kira", llegada: "8:25", tipo: "Urgencia", costo: 150000 },
    { mascota: "Nala", llegada: "8:40", tipo: "General", costo: 60000 },
    { mascota: "Rocky", llegada: "9:00", tipo: "Urgencia", costo: 130000 }
  ];

  for (const item of llegadas) {
    recepcion.registrarLlegada(item);
  }

  const ordenAtencion = ["8:00", "8:20", "8:40", "9:00", "9:20", "9:40", "10:00"];
  const atendidos = [];

  for (const hora of ordenAtencion) {
    const turno = recepcion.llamarSiguiente();
    if (!turno) break;
    const atencion = {
      tipo: turno.tipo === "Urgencia" ? "Consulta urgencia" : "Consulta general",
      costo: turno.costo,
      hora
    };
    editor.agregar(turno.mascota, atencion);
    atendidos.push({ hora, ...turno });
  }

  console.table(atendidos);

  // 3. Corrección de error con Editor (deshacer / rehacer)
  console.log("\n3. Corrección de error con Editor (deshacer / rehacer)");
  const atencionError = { tipo: "Vacuna error", costo: 45000, hora: "9:35" };
  editor.agregar("Max", atencionError);
  console.log("Error registrado en Max. Deshaciendo...");
  editor.deshacer();

  const atencionCorrecta = { tipo: "Vacunación", costo: 45000, hora: "9:35" };
  editor.agregar("Toby", atencionCorrecta);
  console.log("Atención reasignada a Toby. Rehaciendo (sin efecto tras nueva acción):");
  editor.rehacer();

  // 4. Historiales finales
  console.log("\n4. Historiales finales");
  for (const mascota of ["Toby", "Luna", "Kira", "Rocky", "Max", "Simón", "Nala"]) {
    const hist = registro.obtenerHistorial(mascota);
    const items = hist ? hist.aArreglo() : [];
    const total = items.reduce((acc, a) => acc + (a.costo || 0), 0);
    console.log(`- ${mascota}: ${items.length} atención(es), total $${total}`);
  }

  // 5. Búsqueda de servicio, ruta y precio de paquete
  console.log("\n5. Búsqueda, ruta y paquete");
  const hallazgo = buscarRuta(catalogo, "Gata");
  const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
  const paqueteCirugias = sumarPrecios(cirugias) * 0.9;

  console.log("Servicio:", hallazgo ? hallazgo.servicio : null);
  console.log("Ruta:", hallazgo ? hallazgo.ruta.join(" > ") : "No encontrada");
  console.log(`Paquete Cirugías (10% desc.): $${paqueteCirugias}`);
}

runDemo();