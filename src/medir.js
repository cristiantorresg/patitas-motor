const generarVentas = require("./generador");

const {
  totalVendidoInstrumentado,
  ventaMayorInstrumentada,
  totalPorCiudadInstrumentado,
  primeraVenta
} = require("./mediciones");

// Cantidades de ventas que vamos a probar.
const cantidades = [100, 1000, 10000, 100000];

// Aquí guardaremos los resultados.
const resultados = [];

for (const n of cantidades) {
  // Generamos las ventas.
  const ventas = generarVentas(n);

  // Creamos un contador independiente para cada función.
  const contadorTotal = {
    operaciones: 0,
    visitas: 0,
    comparaciones: 0
  };

  const contadorMayor = {
    operaciones: 0,
    visitas: 0,
    comparaciones: 0
  };

  const contadorCiudad = {
    operaciones: 0,
    visitas: 0,
    comparaciones: 0
  };

  const contadorPrimera = {
    operaciones: 0,
    visitas: 0,
    comparaciones: 0
  };

  // Ejecutamos las cuatro funciones.
  totalVendidoInstrumentado(ventas, contadorTotal);

  ventaMayorInstrumentada(ventas, contadorMayor);

  totalPorCiudadInstrumentado(
    ventas,
    "Medellín",
    contadorCiudad
  );

  primeraVenta(ventas, contadorPrimera);

  // Guardamos los resultados de esta cantidad de ventas.
  resultados.push({
    ventas: n,
    totalVendido: contadorTotal.operaciones,
    ventaMayor: contadorMayor.operaciones,
    totalPorCiudad: contadorCiudad.operaciones,
    primeraVenta: contadorPrimera.operaciones
  });
}

// Mostramos la tabla final.
console.log("\n===== MEDICIÓN DE OPERACIONES =====");
console.table(resultados);