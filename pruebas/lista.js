const assert = require("assert");
const ListaEnlazada = require("../src/ListaEnlazada");


function comprobar(lista, esperado, nombre) {
  assert.strictEqual(lista.estaVacia(), esperado.length === 0);

  assert.strictEqual(lista.obtenerTamanio(), esperado.length);

  assert.deepStrictEqual(lista.aArreglo(), esperado);

  if (esperado.length === 0) {
    assert.strictEqual(lista.cabeza, null);
    assert.strictEqual(lista.cola, null);
  } else {
    assert.strictEqual(lista.cabeza.dato, esperado[0]);
    assert.strictEqual(lista.cola.dato, esperado[esperado.length - 1]);
    assert.strictEqual(lista.cola.siguiente, null);
  }

  console.log("Correcto:", nombre);
}


const atencion1 = {
  fecha: "02/02",
  motivo: "Vacunación",
  veterinario: "Dra. Ríos",
  costo: 85000
};

const atencion2 = {
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000
};

const atencion3 = {
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000
};

console.log("\nCASO 1: Agregar al final de una lista vacía");

const lista1 = new ListaEnlazada();

lista1.agregarAlFinal(atencion1);

comprobar(lista1, [atencion1], "Caso 1");

console.log("\nCASO 2: Agregar al final con un nodo");

const lista2 = new ListaEnlazada();

lista2.agregarAlFinal(atencion1);

comprobar(lista2, [atencion1], "Caso 2 - Antes");

lista2.agregarAlFinal(atencion2);

comprobar(lista2, [atencion1, atencion2], "Caso 2 - Después");

console.log("\nCASO 3: Agregar al final con varios nodos");

const lista3 = new ListaEnlazada();

lista3.agregarAlFinal(atencion1);
comprobar(lista3, [atencion1], "Caso 3 - Preparación 1");

lista3.agregarAlFinal(atencion2);
comprobar(lista3, [atencion1, atencion2], "Caso 3 - Preparación 2");

lista3.agregarAlFinal(atencion3);

comprobar(
  lista3,
  [atencion1, atencion2, atencion3],
  "Caso 3 - Después"
);

console.log("\nCASO 4: Agregar al inicio de una lista vacía");

const lista4 = new ListaEnlazada();

lista4.agregarAlInicio(atencion1);

comprobar(lista4, [atencion1], "Caso 4");


console.log("\nCASO 5: Agregar al inicio con un nodo");

const lista5 = new ListaEnlazada();

lista5.agregarAlFinal(atencion1);

comprobar(lista5, [atencion1], "Caso 5 - Antes");

lista5.agregarAlInicio(atencion2);

comprobar(lista5, [atencion2, atencion1], "Caso 5 - Después");

console.log("\nCASO 6: Agregar al inicio con varios nodos");

const lista6 = new ListaEnlazada();

lista6.agregarAlFinal(atencion1);
comprobar(lista6, [atencion1], "Caso 6 - Preparación 1");

lista6.agregarAlFinal(atencion2);
comprobar(lista6, [atencion1, atencion2], "Caso 6 - Preparación 2");

lista6.agregarAlInicio(atencion3);

comprobar(
  lista6,
  [atencion3, atencion1, atencion2],
  "Caso 6 - Después"
);


function verificarEstado(lista, esperado, nombre) {
  assert.strictEqual(lista.obtenerTamanio(), esperado.length);

  assert.deepStrictEqual(lista.aArreglo(), esperado);

  if (esperado.length === 0) {
    assert.strictEqual(lista.cabeza, null);
    assert.strictEqual(lista.cola, null);
  } else {
    assert.strictEqual(lista.cabeza.dato, esperado[0]);
    assert.strictEqual(
      lista.cola.dato,
      esperado[esperado.length - 1]
    );
    assert.strictEqual(lista.cola.siguiente, null);
  }

  console.log("Correcto:", nombre);
}


const vacunacion = {
  fecha: "02/02",
  motivo: "Vacunación",
  veterinario: "Dra. Ríos",
  costo: 85000
};

const control = {
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000
};

const limpieza = {
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000
};

console.log("\nPRUEBA 1: Eliminar en una lista vacía");

const prueba1 = new ListaEnlazada();

const eliminado1 = prueba1.eliminar(
  (dato) => dato.motivo === "Vacunación"
);

assert.strictEqual(eliminado1, null);

verificarEstado(prueba1, [], "Lista vacía");

console.log("\nPRUEBA 2: Eliminar el único nodo");

const prueba2 = new ListaEnlazada();

prueba2.agregarAlFinal(vacunacion);

const eliminado2 = prueba2.eliminar(
  (dato) => dato.motivo === "Vacunación"
);

assert.strictEqual(eliminado2, vacunacion);

verificarEstado(prueba2, [], "Eliminar único nodo");

console.log("\nPRUEBA 3: Eliminar la cabeza");

const prueba3 = new ListaEnlazada();

prueba3.agregarAlFinal(vacunacion);
prueba3.agregarAlFinal(control);
prueba3.agregarAlFinal(limpieza);

const eliminado3 = prueba3.eliminar(
  (dato) => dato.motivo === "Vacunación"
);

assert.strictEqual(eliminado3, vacunacion);

verificarEstado(
  prueba3,
  [control, limpieza],
  "Eliminar cabeza"
);

console.log("\nPRUEBA 4: Eliminar la cola");

const prueba4 = new ListaEnlazada();

prueba4.agregarAlFinal(vacunacion);
prueba4.agregarAlFinal(control);
prueba4.agregarAlFinal(limpieza);

const eliminado4 = prueba4.eliminar(
  (dato) => dato.motivo === "Limpieza dental"
);

assert.strictEqual(eliminado4, limpieza);

verificarEstado(
  prueba4,
  [vacunacion, control],
  "Eliminar cola"
);

console.log("\nPRUEBA 5: Eliminar algo que no existe");

const prueba5 = new ListaEnlazada();

prueba5.agregarAlFinal(vacunacion);
prueba5.agregarAlFinal(control);

const eliminado5 = prueba5.eliminar(
  (dato) => dato.motivo === "Cirugía"
);

assert.strictEqual(eliminado5, null);

verificarEstado(
  prueba5,
  [vacunacion, control],
  "Eliminar dato inexistente"
);

console.log("\nPRUEBA 6: Insertar después de la cola");

const prueba6 = new ListaEnlazada();

prueba6.agregarAlFinal(vacunacion);
prueba6.agregarAlFinal(control);

const resultado6 = prueba6.insertarDespuesDe(
  (dato) => dato.motivo === "Control de peso",
  limpieza
);

assert.strictEqual(resultado6, true);

verificarEstado(
  prueba6,
  [vacunacion, control, limpieza],
  "Insertar después de la cola"
);

console.log("\nPRUEBA ADICIONAL: Insertar en medio");

const prueba7 = new ListaEnlazada();

prueba7.agregarAlFinal(vacunacion);
prueba7.agregarAlFinal(limpieza);

const resultado7 = prueba7.insertarDespuesDe(
  (dato) => dato.motivo === "Vacunación",
  control
);

assert.strictEqual(resultado7, true);

verificarEstado(
  prueba7,
  [vacunacion, control, limpieza],
  "Insertar en medio"
);

console.log("\nPRUEBA ADICIONAL: Buscar atención");

const prueba8 = new ListaEnlazada();

prueba8.agregarAlFinal(vacunacion);
prueba8.agregarAlFinal(control);

const encontrada = prueba8.buscar(
  (dato) => dato.motivo === "Vacunación"
);

assert.strictEqual(encontrada, vacunacion);

const noEncontrada = prueba8.buscar(
  (dato) => dato.motivo === "Cirugía"
);

assert.strictEqual(noEncontrada, null);

verificarEstado(
  prueba8,
  [vacunacion, control],
  "Buscar atención"
);