
const Pila = require("../estructuras/Pila")

class Editor {
  constructor(registro) {
    this.registro = registro;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  vaciarRehacer() {
    while (!this.pilaRehacer.estaVacia()) {
      this.pilaRehacer.desapilar();
    }
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);

    this.vaciarRehacer();

    this.pilaDeshacer.apilar({
      tipo: "agregar",
      mascota: mascota,
      atencion: atencion
    });
  }

  eliminar(mascota, condicion) {
    const historial = this.registro.obtenerHistorial(mascota);

    if (historial === null) {
      return null;
    }

    let actual = historial.cabeza;
    let anterior = null;

    while (actual !== null && !condicion(actual.dato)) {
      anterior = actual;
      actual = actual.siguiente;
    }

    if (actual === null) {
      return null;
    }

    const atencion = historial.eliminar(condicion);

    this.vaciarRehacer();

    this.pilaDeshacer.apilar({
      tipo: "eliminar",
      mascota: mascota,
      atencion: atencion,
      anterior: anterior === null ? null : anterior.dato
    });

    return atencion;
  }

  deshacer() {
    if (this.pilaDeshacer.estaVacia()) {
      return null;
    }

    const accion = this.pilaDeshacer.desapilar();
    const historial = this.registro.obtenerHistorial(accion.mascota);

    if (accion.tipo === "agregar") {
      historial.eliminar(
        (dato) => dato === accion.atencion
      );
    } else {
      if (accion.anterior === null) {
        historial.agregarAlInicio(accion.atencion);
      } else {
        historial.insertarDespuesDe(
          (dato) => dato === accion.anterior,
          accion.atencion
        );
      }
    }

    this.pilaRehacer.apilar(accion);

    return accion;
  }

  rehacer() {
    if (this.pilaRehacer.estaVacia()) {
      return null;
    }

    const accion = this.pilaRehacer.desapilar();

    if (accion.tipo === "agregar") {
      this.registro.registrarAtencion(
        accion.mascota,
        accion.atencion
      );
    } else {
      const historial = this.registro.obtenerHistorial(accion.mascota);

      historial.eliminar(
        (dato) => dato === accion.atencion
      );
    }

    this.pilaDeshacer.apilar(accion);

    return accion;
  }
}

module.exports = Editor;
