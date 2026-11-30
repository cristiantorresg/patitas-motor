// Suma una operación al contador.
function contarOperacion(contador, tipo) {
  contador.operaciones++;

  if (tipo === "visita") {
    contador.visitas++;
  }

  if (tipo === "comparacion") {
    contador.comparaciones++;
  }
}

// Suma el valor de todas las ventas.
function totalVendidoInstrumentado(ventas, contador) {
  let total = 0;

  for (const venta of ventas) {
    contarOperacion(contador, "visita");

    total += venta.cantidad * venta.precio;
  }

  return total;
}

// Encuentra la venta de mayor valor.
function ventaMayorInstrumentada(ventas, contador) {
  let mayor = null;

  for (const venta of ventas) {
    contarOperacion(contador, "visita");

    const valorActual = venta.cantidad * venta.precio;

    if (mayor === null) {
      mayor = venta;
    } else {
      contarOperacion(contador, "comparacion");

      const valorMayor = mayor.cantidad * mayor.precio;

      if (valorActual > valorMayor) {
        mayor = venta;
      }
    }
  }

  return mayor;
}

// Suma el valor de las ventas de una ciudad.
function totalPorCiudadInstrumentado(ventas, ciudadBuscada, contador) {
  let total = 0;

  for (const venta of ventas) {
    contarOperacion(contador, "visita");

    contarOperacion(contador, "comparacion");

    if (venta.ciudad === ciudadBuscada) {
      total += venta.cantidad * venta.precio;
    }
  }

  return total;
}

// Devuelve la primera venta sin recorrer el arreglo.
function primeraVenta(ventas, contador) {
  if (ventas.length === 0) {
    return null;
  }

  contador.operaciones++;

  return ventas[0];
}

module.exports = {
  totalVendidoInstrumentado,
  ventaMayorInstrumentada,
  totalPorCiudadInstrumentado,
  primeraVenta
};