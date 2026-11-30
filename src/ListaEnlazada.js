
const Nodo = require("./Nodo");

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  // Agregar un nodo al final
  agregarAlFinal(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.cabeza === null) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
    } else {
      this.cola.siguiente = nuevoNodo;
      this.cola = nuevoNodo;
    }

    this.tamanio++;
  }

  // Agregar un nodo al inicio
  agregarAlInicio(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.cabeza === null) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
    } else {
      nuevoNodo.siguiente = this.cabeza;
      this.cabeza = nuevoNodo;
    }

    this.tamanio++;
  }

  // Recorrer todos los nodos
  recorrer(callback) {
    let actual = this.cabeza;

    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  // Convertir la lista en un arreglo
  aArreglo() {
    const arreglo = [];

    this.recorrer((dato) => {
      arreglo.push(dato);
    });

    return arreglo;
  }

  // Comprobar si la lista está vacía
  estaVacia() {
    return this.cabeza === null;
  }

  // Obtener la cantidad de nodos
  obtenerTamanio() {
    return this.tamanio;
  }
}

module.exports = ListaEnlazada;
