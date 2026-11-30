// Productos y sus precios fijos.
const productos = [
  { nombre: "Café tradicional", precio: 15000 },
  { nombre: "Café especial", precio: 22000 },
  { nombre: "Chocolate", precio: 12000 },
  { nombre: "Té", precio: 10000 },
  { nombre: "Galletas", precio: 8000 }
];

// Ciudades disponibles.
const ciudades = [
  "Medellín",
  "Bogotá",
  "Cali",
  "Pereira"
];

// Función para escoger un número aleatorio entre mínimo y máximo.
function numeroAleatorio(minimo, maximo) {
  return Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
}

// Genera un arreglo con la cantidad de ventas solicitada.
function generarVentas(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("La cantidad de ventas debe ser un entero positivo o cero.");
  }

  const ventas = [];

  // Cantidad de clientes distintos: entre 1 y n/3.
  const cantidadClientes = Math.max(1, Math.floor(n / 3));

  for (let i = 0; i < n; i++) {
    const productoElegido = productos[
      numeroAleatorio(0, productos.length - 1)
    ];

    const ciudadElegida = ciudades[
      numeroAleatorio(0, ciudades.length - 1)
    ];

    const venta = {
      cliente: "Cliente " + numeroAleatorio(1, cantidadClientes),
      producto: productoElegido.nombre,
      ciudad: ciudadElegida,
      cantidad: numeroAleatorio(1, 5),
      precio: productoElegido.precio
    };

    ventas.push(venta);
  }

  return ventas;
}

module.exports = generarVentas;