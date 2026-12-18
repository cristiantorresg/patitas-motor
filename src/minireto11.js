
// src/minireto11.js
import { catalogo } from "./catalogo.js";

export const ventasDiarias = [
  320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
  480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
  710, 380, 360, 440, 500, 590, 650, 720, 400, 370
];

// 1. Fuerza bruta: O(n * k) tiempo, O(1) espacio extra
export function mejorSemanaBruta(dias, k) {
  if (!Array.isArray(dias) || k <= 0 || k > dias.length) {
    return null;
  }

  let mejorTotal = -Infinity;
  let indiceInicio = -1;

  for (let i = 0; i <= dias.length - k; i++) {
    let suma = 0;
    for (let j = i; j < i + k; j++) {
      suma += dias[j];
    }
    if (suma > mejorTotal) {
      mejorTotal = suma;
      indiceInicio = i;
    }
  }

  return { indiceInicio, diaInicio: indiceInicio + 1, total: mejorTotal };
}

// 2. Ventana deslizante de tamaño fijo: O(n) tiempo, O(1) espacio extra
export function mejorSemana(dias, k) {
  if (!Array.isArray(dias) || k <= 0 || k > dias.length) {
    return null;
  }

  let ventana = 0;
  for (let i = 0; i < k; i++) {
    ventana += dias[i];
  }

  let mejorTotal = ventana;
  let indiceInicio = 0;

  for (let i = 1; i <= dias.length - k; i++) {
    ventana += dias[i + k - 1] - dias[i - 1];
    if (ventana > mejorTotal) {
      mejorTotal = ventana;
      indiceInicio = i;
    }
  }

  return { indiceInicio, diaInicio: indiceInicio + 1, total: mejorTotal };
}

// Extraer precios del catálogo de forma recursiva
function extraerPrecios(categoria, destino = []) {
  for (const servicio of categoria.servicios) {
    destino.push(servicio.precio);
  }
  for (const subcategoria of categoria.subcategorias) {
    extraerPrecios(subcategoria, destino);
  }
  return destino;
}

// 5. Dos punteros sobre arreglo ordenado: O(n log n) por el sort + O(n) del recorrido
export function parMasCercano(precios, presupuesto) {
  if (!Array.isArray(precios) || precios.length < 2 || presupuesto <= 0) {
    return null;
  }

  const ordenados = [...precios].sort((a, b) => a - b);
  let izq = 0;
  let der = ordenados.length - 1;
  let mejorPar = null;
  let mejorSuma = -1;

  while (izq < der) {
    const suma = ordenados[izq] + ordenados[der];
    if (suma <= presupuesto) {
      if (suma > mejorSuma) {
        mejorSuma = suma;
        mejorPar = [ordenados[izq], ordenados[der]];
      }
      izq++;
    } else {
      der--;
    }
  }

  return mejorPar ? { par: mejorPar, total: mejorSuma } : null;
}

// --- Verificación rápida ---
const k = 7;
console.log("Bruta (septiembre):", mejorSemanaBruta(ventasDiarias, k));
console.log("Ventana (septiembre):", mejorSemana(ventasDiarias, k));
// Resultado: día de inicio 24 (índice 23), total 3670 (miles de pesos)

const preciosCatalogo = extraerPrecios(catalogo);
console.log("Presupuesto 100.000:", parMasCercano(preciosCatalogo, 100000)); // null
console.log("Presupuesto 140.000:", parMasCercano(preciosCatalogo, 140000)); // [45000, 90000], total 135000
console.log("Presupuesto 40.000:", parMasCercano(preciosCatalogo, 40000));   // null
console.log("Caso borde k > dias:", mejorSemana(ventasDiarias, 40));         // null