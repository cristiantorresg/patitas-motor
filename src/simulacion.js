const Recepcion = require("./Recepcion");
const RegistroClinico = require("./RegistroClinico");
const Editor = require("./Editor");

const recepcion = new Recepcion();
const registro = new RegistroClinico();
const editor = new Editor(registro);

// Llegadas de las mascotas
const llegadas = [
  {
    mascota: "Toby",
    tutor: "Carlos",
    horaLlegada: "8:00",
    tipo: "General",
    motivo: "Control de vacunas"
  },
  {
    mascota: "Max",
    tutor: "Ana",
    horaLlegada: "8:05",
    tipo: "General",
    motivo: "Revisión de piel"
  },
  {
    mascota: "Luna",
    tutor: "Laura",
    horaLlegada: "8:10",
    tipo: "Urgencia",
    motivo: "Intoxicación"
  },
  {
    mascota: "Simón",
    tutor: "Pedro",
    horaLlegada: "8:20",
    tipo: "General",
    motivo: "Corte de uñas"
  },
  {
    mascota: "Kira",
    tutor: "Sofía",
    horaLlegada: "8:25",
    tipo: "Urgencia",
    motivo: "Herida en pata"
  },
  {
    mascota: "Nala",
    tutor: "María",
    horaLlegada: "8:40",
    tipo: "General",
    motivo: "Desparasitación"
  },
  {
    mascota: "Rocky",
    tutor: "Juan",
    horaLlegada: "9:00",
    tipo: "Urgencia",
    motivo: "Dificultad para respirar"
  }
];

function horaAMinutos(hora) {
  const partes = hora.split(":");
  return Number(partes[0]) * 60 + Number(partes[1]);
}

function minutosAHora(minutos) {
  const horas = Math.floor(minutos / 60);
  let minutosRestantes = minutos % 60;

  if (minutosRestantes < 10) {
    minutosRestantes = "0" + minutosRestantes;
  }

  return horas + ":" + minutosRestantes;
}

const resultados = [];

let indice = 0;
let tiempo = horaAMinutos("8:00");
let finAtencion = 0;
let turnoEnAtencion = null;
let errorSimulado = false;

// Recorrer la mañana
while (
  indice < llegadas.length ||
  !recepcion.urgencias.estaVacia() ||
  !recepcion.generales.estaVacia() ||
  turnoEnAtencion !== null
) {

  // Registrar las mascotas que llegan en este minuto
  while (
    indice < llegadas.length &&
    horaAMinutos(llegadas[indice].horaLlegada) === tiempo
  ) {
    recepcion.registrarLlegada(llegadas[indice]);
    indice++;
  }

  // Comprobar si terminó la atención actual
  if (turnoEnAtencion !== null && tiempo >= finAtencion) {

    const atencion = {
      fecha: turnoEnAtencion.horaAtencion,
      motivo: turnoEnAtencion.motivo,
      veterinario: "Veterinaria Patitas",
      costo: 0
    };

    // Simular el error de registrar la atención en otra mascota
    if (!errorSimulado) {
      console.log("\nERROR: atención registrada en la mascota equivocada.");

      editor.agregar("Max", atencion);

      console.log("Deshaciendo el registro incorrecto...");
      editor.deshacer();

      console.log("Registrando la atención en la mascota correcta.");
      editor.agregar(turnoEnAtencion.mascota, atencion);

      errorSimulado = true;
    } else {
      editor.agregar(turnoEnAtencion.mascota, atencion);
    }

    turnoEnAtencion = null;
  }

  // Si el consultorio está libre, llamar al siguiente
  if (turnoEnAtencion === null) {
    const turno = recepcion.llamarSiguiente();

    if (turno !== null) {
      turno.horaAtencion = minutosAHora(tiempo);

      turno.espera =
        tiempo - horaAMinutos(turno.horaLlegada);

      resultados.push(turno);

      turnoEnAtencion = turno;
      finAtencion = tiempo + 20;
    }
  }

  tiempo++;
}

// Mostrar el reporte de atención
console.log("\n===== REPORTE DE ATENCIÓN =====");

console.table(
  resultados.map((turno, indice) => ({
    orden: indice + 1,
    mascota: turno.mascota,
    tipo: turno.tipo,
    llegada: turno.horaLlegada,
    atencion: turno.horaAtencion,
    espera: turno.espera + " minutos"
  }))
);

// Mostrar los historiales clínicos
console.log("\n===== HISTORIALES CLÍNICOS =====");

const mascotas = registro.obtenerMascotas();

for (const mascota of mascotas) {
  const historial = registro.obtenerHistorial(mascota);

  console.log("\nMascota:", mascota);

  console.table(
    historial.aArreglo().map((atencion) => ({
      fecha: atencion.fecha,
      motivo: atencion.motivo,
      veterinario: atencion.veterinario,
      costo: atencion.costo
    }))
  );
}

// Validar qué sucede si se intenta llamar con las colas vacías
console.log("\n===== VALIDACIÓN DE SALA VACÍA =====");

const siguiente = recepcion.llamarSiguiente();

if (siguiente === null) {
  console.log("No hay mascotas esperando. La sala está vacía.");
} else {
  console.log("Siguiente mascota:", siguiente.mascota);
}

// Calcular promedios de espera
let totalUrgencias = 0;
let cantidadUrgencias = 0;
let totalGenerales = 0;
let cantidadGenerales = 0;

for (const turno of resultados) {
  if (turno.tipo === "Urgencia") {
    totalUrgencias += turno.espera;
    cantidadUrgencias++;
  } else {
    totalGenerales += turno.espera;
    cantidadGenerales++;
  }
}

console.log("\n===== PROMEDIO DE ESPERA =====");

console.log(
  "Urgencias:",
  (totalUrgencias / cantidadUrgencias).toFixed(2),
  "minutos"
);

console.log(
  "Generales:",
  (totalGenerales / cantidadGenerales).toFixed(2),
  "minutos"
);