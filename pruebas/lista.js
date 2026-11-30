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