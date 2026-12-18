// src/minireto10.js

import { catalogo } from "./catalogo.js";

// 1. Buscar servicio con retorno temprano
export function buscarServicio(categoria, nombre) {
  if (!categoria) return null;

  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return servicio;
    }
  }

  for (const subcategoria of categoria.subcategorias) {
    const encontrado = buscarServicio(subcategoria, nombre);
    if (encontrado !== null) {
      return encontrado; // Detiene el recorrido al encontrarlo
    }
  }

  return null;
}

// 2. Ruta completa del servicio como arreglo
export function rutaDeServicio(categoria, nombre) {
  if (!categoria) return null;

  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return [categoria.nombre, servicio.nombre];
    }
  }

  for (const subcategoria of categoria.subcategorias) {
    const rutaSub = rutaDeServicio(subcategoria, nombre);
    if (rutaSub !== null) {
      return [categoria.nombre, ...rutaSub];
    }
  }

  return null;
}

// 3. Suma recursiva separada del descuento único del 10 % al final
function sumarServiciosRecursivo(categoria) {
  if (!categoria) return 0;

  let suma = 0;

  for (const servicio of categoria.servicios) {
    suma += servicio.precio;
  }

  for (const subcategoria of categoria.subcategorias) {
    suma += sumarServiciosRecursivo(subcategoria);
  }

  return suma;
}

export function precioPaquete(categoria) {
  const totalSinDescuento = sumarServiciosRecursivo(categoria);
  return totalSinDescuento * 0.9;
}

// 4. Servicios en rango [min, max] con función auxiliar recursiva
function recolectarEnRango(categoria, min, max, resultados) {
  if (!categoria) return;

  for (const servicio of categoria.servicios) {
    if (servicio.precio >= min && servicio.precio <= max) {
      resultados.push(servicio);
    }
  }

  for (const subcategoria of categoria.subcategorias) {
    recolectarEnRango(subcategoria, min, max, resultados);
  }
}

export function serviciosEnRango(categoria, min, max) {
  const encontrados = [];
  recolectarEnRango(categoria, min, max, encontrados);
  return encontrados;
}