const Nodo = require("./Nodo");

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  // Agregar al final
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

  // Agregar al inicio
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

  // Recorrer la lista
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

  // Comprobar si está vacía
  estaVacia() {
    return this.cabeza === null;
  }

  // Obtener el tamaño
  obtenerTamanio() {
    return this.tamanio;
  }

  // Buscar un dato
  buscar(condicion) {
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato;
      }

      actual = actual.siguiente;
    }

    return null;
  }

  // Insertar después de un nodo
  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        const nuevoNodo = new Nodo(dato);

        nuevoNodo.siguiente = actual.siguiente;
        actual.siguiente = nuevoNodo;

        if (actual === this.cola) {
          this.cola = nuevoNodo;
        }

        this.tamanio++;

        return true;
      }

      actual = actual.siguiente;
    }

    return false;
  }

  // Eliminar un nodo
  eliminar(condicion) {
    let actual = this.cabeza;
    let anterior = null;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        if (anterior === null) {
          this.cabeza = actual.siguiente;
        } else {
          anterior.siguiente = actual.siguiente;
        }

        if (actual === this.cola) {
          this.cola = anterior;
        }

        this.tamanio--;

        if (this.tamanio === 0) {
          this.cabeza = null;
          this.cola = null;
        }

        return actual.dato;
      }

      anterior = actual;
      actual = actual.siguiente;
    }

    return null;
  }

  // Tamaño recursivo
  tamanioRecursivo() {
    const contarDesde = (nodo) => {
      if (nodo === null) return 0;
      return 1 + contarDesde(nodo.siguiente);
    };

    return contarDesde(this.cabeza);
  }

  // Costo total recursivo
  costoTotalRecursivo() {
    const sumarDesde = (nodo) => {
      if (nodo === null) return 0;
      const costoActual = Number(nodo.dato?.costo ?? 0);
      return costoActual + sumarDesde(nodo.siguiente);
    };

    return sumarDesde(this.cabeza);
  }

  // Buscar recursivo
  buscarRecursivo(condicion) {
    const buscarDesde = (nodo) => {
      if (nodo === null) return null;
      if (condicion(nodo.dato)) return nodo.dato;
      return buscarDesde(nodo.siguiente);
    };

    return buscarDesde(this.cabeza);
  }

  // Imprimir del más reciente al más antiguo sin estructuras auxiliares
  imprimirAlReves() {
    const imprimirDesde = (nodo) => {
      if (nodo === null) return;
      imprimirDesde(nodo.siguiente);
      console.log(nodo.dato);
    };

    imprimirDesde(this.cabeza);
  }
}

module.exports = ListaEnlazada;