# Motor Patitas v1.0

Motor de simulación clínica en Node.js para la veterinaria Patitas: gestiona turnos con prioridad de urgencias, historiales clínicos por mascota, deshacer/rehacer de cambios y catálogo jerárquico de servicios.

## Estructura del proyecto

- `src/estructuras/`: `Nodo`, `ListaEnlazada`, `Cola`, `Pila`.
- `src/dominio/`: `RegistroClinico`, `Recepcion`, `Editor`, `catalogo`.
- `demo.js`: demostración integral en 5 secciones.
- `pruebas/todo.js`: suite de pruebas con casos normales y bordes (`OK`/`FALLA`).

## Ejecución

```bash
git clone <url-del-repositorio>
cd patitas-motor
node demo.js
node pruebas/todo.js