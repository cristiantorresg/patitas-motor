// pruebas/pruebasMinireto11.js
import { ventasDiarias, mejorSemanaBruta, mejorSemana } from "../src/minireto11.js";

const totalDias = 100_000;
const diasAleatorios = Array.from({ length: totalDias }, () =>
  Math.floor(Math.random() * 600) + 200
);

const resSeptBruta = mejorSemanaBruta(ventasDiarias, 7);
const resSeptVentana = mejorSemana(ventasDiarias, 7);
console.log("Coinciden en septiembre:", JSON.stringify(resSeptBruta) === JSON.stringify(resSeptVentana));

const t0 = performance.now();
const resAleatoriaBruta = mejorSemanaBruta(diasAleatorios, 7);
const t1 = performance.now();

const t2 = performance.now();
const resAleatoriaVentana = mejorSemana(diasAleatorios, 7);
const t3 = performance.now();

console.log("Coinciden en 100k días:", JSON.stringify(resAleatoriaBruta) === JSON.stringify(resAleatoriaVentana));
console.log(`Fuerza bruta (100k): ${(t1 - t0).toFixed(2)} ms`);
console.log(`Ventana deslizante (100k): ${(t3 - t2).toFixed(2)} ms`);