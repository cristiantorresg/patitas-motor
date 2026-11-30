
const { performance } = require("perf_hooks");
const assert = require("assert");
const Cola = require("../src/Cola");

const cola = new Cola();

const turnos = [
  {
    mascota: "Lola",
    tutor: "Carlos",
    horaLlegada: "08:00",
    motivo: "Vacunación"
  },
  {
    mascota: "Toby",
    tutor: "Ana",
    horaLlegada: "08:10",
    motivo: "Consulta"
  },
  {
    mascota: "Mía",
    tutor: "Laura",
    horaLlegada: "08:20",
    motivo: "Control"
  },
  {
    mascota: "Max",
    tutor: "Pedro",
    horaLlegada: "08:30",
    motivo: "Radiografía"
  },
  {
    mascota: "Luna",
    tutor: "Sofía",
    horaLlegada: "08:40",
    motivo: "Revisión"
  }
];

// Comprobar cola vacía
assert.strictEqual(cola.estaVacia(), true);
assert.strictEqual(cola.desencolar(), null);
assert.strictEqual(cola.verFrente(), null);
assert.strictEqual(cola.tamanio(), 0);

// Encolar los cinco turnos
for (const turno of turnos) {
  cola.encolar(turno);
}

// Comprobar cantidad y primer turno
assert.strictEqual(cola.tamanio(), 5);
assert.strictEqual(cola.verFrente().mascota, "Lola");

// Desencolar el primer turno
const primero = cola.desencolar();

assert.strictEqual(primero.mascota, "Lola");
assert.strictEqual(cola.verFrente().mascota, "Toby");
assert.strictEqual(cola.tamanio(), 4);

// Desencolar los turnos restantes
assert.strictEqual(cola.desencolar().mascota, "Toby");
assert.strictEqual(cola.desencolar().mascota, "Mía");
assert.strictEqual(cola.desencolar().mascota, "Max");
assert.strictEqual(cola.desencolar().mascota, "Luna");

// Comprobar que quedó vacía
assert.strictEqual(cola.estaVacia(), true);
assert.strictEqual(cola.tamanio(), 0);
assert.strictEqual(cola.frente, null);
assert.strictEqual(cola.final, null);
assert.strictEqual(cola.desencolar(), null);

console.log("Todas las pruebas de la cola fueron exitosas.");



const cantidad = 100000;

// Crear los 100.000 turnos para la medición
const datos = [];

for (let i = 0; i < cantidad; i++) {
  datos.push({
    mascota: "Mascota " + i,
    tutor: "Tutor " + i,
    horaLlegada: "09:00",
    motivo: "Consulta"
  });
}

// Medir nuestra Cola
const colaMedicion = new Cola();

let inicio = performance.now();

for (const turno of datos) {
  colaMedicion.encolar(turno);
}

let fin = performance.now();
const tiempoEncolarCola = fin - inicio;

inicio = performance.now();

while (!colaMedicion.estaVacia()) {
  colaMedicion.desencolar();
}

fin = performance.now();
const tiempoDesencolarCola = fin - inicio;

// Medir el arreglo
const arreglo = [];

inicio = performance.now();

for (const turno of datos) {
  arreglo.push(turno);
}

fin = performance.now();
const tiempoEncolarArreglo = fin - inicio;

inicio = performance.now();

while (arreglo.length > 0) {
  arreglo.shift();
}

fin = performance.now();
const tiempoDesencolarArreglo = fin - inicio;

// Mostrar resultados
console.log("\n===== COMPARACIÓN DE RENDIMIENTO =====");

console.table([
  {
    Implementacion: "Cola enlazada",
    Encolar: tiempoEncolarCola.toFixed(3) + " ms",
    Desencolar: tiempoDesencolarCola.toFixed(3) + " ms"
  },
  {
    Implementacion: "Arreglo",
    Encolar: tiempoEncolarArreglo.toFixed(3) + " ms",
    Desencolar: tiempoDesencolarArreglo.toFixed(3) + " ms"
  }
]);
