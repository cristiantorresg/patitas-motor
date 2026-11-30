const RegistroClinico = require("./RegistroClinico");

// Creamos el registro general de la clínica.
const registro = new RegistroClinico();

// Datos digitalizados de las mascotas.
const atenciones = [
  {
    mascota: "Lola",
    fecha: "02/02",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
  },
  {
    mascota: "Lola",
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
  },
  {
    mascota: "Lola",
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
  },
  {
    mascota: "Toby",
    fecha: "10/01",
    motivo: "Consulta por cojera",
    veterinario: "Dr. Gómez",
    costo: 60000
  },
  {
    mascota: "Toby",
    fecha: "12/01",
    motivo: "Radiografía de pata",
    veterinario: "Dr. Gómez",
    costo: 120000
  },
  {
    mascota: "Toby",
    fecha: "05/04",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
  },
  {
    mascota: "Mía",
    fecha: "18/02",
    motivo: "Esterilización",
    veterinario: "Dra. Ríos",
    costo: 280000
  },
  {
    mascota: "Mía",
    fecha: "25/02",
    motivo: "Control posquirúrgico",
    veterinario: "Dra. Ríos",
    costo: 0
  }
];

// Registramos todas las atenciones.
for (const atencion of atenciones) {
  registro.registrarAtencion(atencion.mascota, atencion);
}

// Recorremos las mascotas y mostramos sus historiales.
for (const mascota of registro.obtenerMascotas()) {
  const historial = registro.obtenerHistorial(mascota);

  let costoTotal = 0;

  console.log("\n================================");
  console.log("HISTORIAL DE: " + mascota);
  console.log("================================");

  // Mostramos cada atención y sumamos sus costos.
  historial.recorrer((atencion) => {
    console.log("Fecha: " + atencion.fecha);
    console.log("Motivo: " + atencion.motivo);
    console.log("Veterinario: " + atencion.veterinario);
    console.log("Costo: $" + atencion.costo.toLocaleString("es-CO"));
    console.log("-------------------------------");

    costoTotal += atencion.costo;
  });

  // Buscamos la vacunación de la mascota.
  const vacunacion = historial.buscar((atencion) => {
    return atencion.motivo.toLowerCase().includes("vacunación");
  });

  console.log("Número de atenciones: " + historial.obtenerTamanio());
  console.log("Costo total: $" + costoTotal.toLocaleString("es-CO"));

  if (vacunacion !== null) {
    console.log(
      "Última vacunación: " +
      vacunacion.fecha +
      " - " +
      vacunacion.motivo
    );
  } else {
    console.log("Última vacunación: sin registro");
  }
}