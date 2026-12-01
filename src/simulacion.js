
const Recepcion = require("./Recepcion");

const recepcion = new Recepcion();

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

// Convertir una hora a minutos
function horaAMinutos(hora) {
  const partes = hora.split(":");
  return Number(partes[0]) * 60 + Number(partes[1]);
}

// Convertir minutos a una hora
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

// Recorrer el tiempo de la mañana
while (
  indice < llegadas.length ||
  !recepcion.urgencias.estaVacia() ||
  !recepcion.generales.estaVacia() ||
  tiempo < finAtencion
) {

  // Registrar las mascotas que llegan en este minuto
  while (
    indice < llegadas.length &&
    horaAMinutos(llegadas[indice].horaLlegada) === tiempo
  ) {
    recepcion.registrarLlegada(llegadas[indice]);
    indice++;
  }

  // Comprobar si el consultorio está libre
  if (tiempo >= finAtencion) {
    const turno = recepcion.llamarSiguiente();

    if (turno !== null) {
      turno.horaAtencion = minutosAHora(tiempo);

      turno.espera =
        tiempo - horaAMinutos(turno.horaLlegada);

      resultados.push(turno);

      // La atención dura 20 minutos
      finAtencion = tiempo + 20;
    }
  }

  tiempo++;
}

// Mostrar el orden de atención
console.log("===== ORDEN DE ATENCIÓN =====");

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

// Calcular los promedios de espera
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

const promedioUrgencias = totalUrgencias / cantidadUrgencias;
const promedioGenerales = totalGenerales / cantidadGenerales;

console.log("===== PROMEDIO DE ESPERA =====");

console.log(
  "Urgencias:",
  promedioUrgencias.toFixed(2),
  "minutos"
);

console.log(
  "Generales:",
  promedioGenerales.toFixed(2),
  "minutos"
);
