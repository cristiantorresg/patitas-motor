// pruebasMinireto10.js
import { catalogo } from "../src/catalogo.js";
import {
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango
} from "../src/minireto10.js";

const consultas = catalogo.subcategorias.find((c) => c.nombre === "Consultas");
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");

// buscarServicio
console.log("buscarServicio (nivel 1):", buscarServicio(consultas, "Consulta general"));
console.log("buscarServicio (profundo):", buscarServicio(catalogo, "Gata"));
console.log("buscarServicio (inexistente):", buscarServicio(catalogo, "Peluquería")); // null

// rutaDeServicio
console.log("rutaDeServicio (nivel 1):", rutaDeServicio(consultas, "Consulta general"));
// ["Consultas", "Consulta general"]
console.log("rutaDeServicio (Gata):", rutaDeServicio(catalogo, "Gata"));
// ["Patitas", "Cirugías", "Esterilización", "Gata"]
console.log("rutaDeServicio (Peluquería):", rutaDeServicio(catalogo, "Peluquería")); // null

// precioPaquete
console.log("precioPaquete (Cirugías):", precioPaquete(cirugias)); // 702000
console.log("precioPaquete (Patitas):", precioPaquete(catalogo)); // 1120500

// serviciosEnRango
console.log("serviciosEnRango [80000, 150000]:", serviciosEnRango(catalogo, 80000, 150000));
// 5 servicios: Consulta a domicilio (90000), Dermatología (110000),
// Cardiología (130000), Con anestesia (150000), Triple felina (85000)
console.log("serviciosEnRango (sin coincidencias):", serviciosEnRango(catalogo, 500000, 900000)); // []