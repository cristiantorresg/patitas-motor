const ListaEnlazada = require("../estructuras/ListaEnlazada");

class RegistroClinico {
  constructor() {
    this.historiales = {};
  }

  registrarAtencion(mascota, atencion) {
    // Si la mascota todavía no tiene historial, creamos uno.
    if (!this.historiales[mascota]) {
      this.historiales[mascota] = new ListaEnlazada();
    }

    // Agregamos la atención al final de su lista.
    this.historiales[mascota].agregarAlFinal(atencion);
  }

  obtenerHistorial(mascota) {
    return this.historiales[mascota] || null;
  }

  obtenerMascotas() {
    return Object.keys(this.historiales);
  }
}

module.exports = RegistroClinico;