
# Bitácora - Patitas v0.1
    Semana 2
## Minireto 1: Creación de nodos

### Objetivo

Crear tres nodos que representen las atenciones
veterinarias de Lola y conectarlos manualmente
mediante referencias.

### Diagrama de la lista enlazada

cabeza
  |
  v
[nodo1: Vacunación]
  |
  v
[nodo2: Control de peso]
  |
  v
[nodo3: Limpieza dental]
  |
  v
 null

### Recorrido

Se utilizó un ciclo while para recorrer la lista
desde el primer nodo hasta llegar a null.

En cada vuelta se imprimió la atención almacenada
en el nodo actual.

### Costo total

Vacunación: $85.000
Control de peso: $40.000
Limpieza dental: $150.000

Total: $275.000

### Experimento: pérdida de un enlace

Se modificó el siguiente del primer nodo,
asignándole el valor null.

Código utilizado:

nodo1.siguiente = null;

Después de esta modificación, la lista quedó
desconectada de los otros dos nodos.

El recorrido solamente pudo mostrar la primera
atención de Lola, porque el primer nodo ya no
tenía una conexión con el segundo nodo.

Los otros dos nodos siguen existiendo, pero ya
no son accesibles desde la cabeza.

### Aprendizaje

Aprendí que los nodos se conectan mediante
referencias y que la cabeza permite comenzar
el recorrido de una lista enlazada.

También comprendí que perder una conexión
puede impedir el acceso a los nodos siguientes.



# Minireto 2: Lista enlazada con cabeza y cola

## 1. Agregar al final

### Caso 1: Lista vacía

Antes:

cabeza = null
cola = null

Después:

cabeza ──> [Nodo nuevo] ──> null
             ↑
            cola

Ambas referencias apuntan al nuevo nodo.

### Caso 2: Lista con un nodo

Antes:

cabeza ──> [Nodo 1] ──> null
             ↑
            cola

Después:

cabeza ──> [Nodo 1] ──> [Nodo nuevo] ──> null
                              ↑
                             cola

El siguiente del nodo anterior apunta al nuevo.
La cola se actualiza al nuevo nodo.

### Caso 3: Lista con varios nodos

Antes:

cabeza ──> [Nodo 1] ──> [Nodo 2] ──> [Nodo 3]
                                          ↑
                                         cola

Después:

cabeza ──> [Nodo 1] ──> [Nodo 2] ──> [Nodo 3] ──> [Nodo nuevo]
                                                        ↑
                                                       cola

El siguiente de la antigua cola apunta al nuevo.
La cola se actualiza al nuevo nodo.

## 2. Agregar al inicio

### Caso 4: Lista vacía

Antes:

cabeza = null
cola = null

Después:

cabeza ──> [Nodo nuevo] ──> null
             ↑
            cola

Ambas referencias apuntan al nuevo nodo.

### Caso 5: Lista con un nodo

Antes:

cabeza ──> [Nodo 1] ──> null
             ↑
            cola

Después:

cabeza ──> [Nodo nuevo] ──> [Nodo 1] ──> null
             ↑                          ↑
           cabeza                      cola

El siguiente del nuevo nodo apunta al antiguo primero.
La cabeza se actualiza al nuevo nodo.

### Caso 6: Lista con varios nodos

Antes:

cabeza ──> [Nodo 1] ──> [Nodo 2] ──> [Nodo 3]
                                          ↑
                                         cola

Después:

cabeza ──> [Nodo nuevo] ──> [Nodo 1] ──> [Nodo 2] ──> [Nodo 3]
             ↑                                           ↑
           cabeza                                       cola

El siguiente del nuevo nodo apunta al antiguo primero.
La cabeza se actualiza al nuevo nodo.

## Aprendizaje

La cabeza siempre apunta al primer nodo y la cola
siempre apunta al último.

Cuando la lista está vacía, ambas referencias son null.
Cuando agregamos el primer nodo, ambas apuntan al mismo nodo.




# Minireto 3: Búsqueda, inserción y eliminación

## 1. Casos de eliminación

### Caso 1: Eliminar la cabeza

Antes:

cabeza
  |
  v
[Nodo 1] --> [Nodo 2] --> [Nodo 3]
                            ^
                           cola

Eliminamos el Nodo 1.

Después:

cabeza
  |
  v
[Nodo 2] --> [Nodo 3]
                ^
               cola

La cabeza ahora apunta al Nodo 2.
La cola sigue apuntando al Nodo 3.
El tamaño disminuye en 1.

### Caso 2: Eliminar un nodo intermedio

Antes:

cabeza
  |
  v
[Nodo 1] --> [Nodo 2] --> [Nodo 3]
                            ^
                           cola

Eliminamos el Nodo 2.

Después:

cabeza
  |
  v
[Nodo 1] ----------> [Nodo 3]
                         ^
                        cola

El Nodo 1 ahora apunta directamente al Nodo 3.
La cabeza y la cola no cambian.
El tamaño disminuye en 1.

### Caso 3: Eliminar la cola

Antes:

cabeza
  |
  v
[Nodo 1] --> [Nodo 2] --> [Nodo 3]
                            ^
                           cola

Eliminamos el Nodo 3.

Después:

cabeza
  |
  v
[Nodo 1] --> [Nodo 2] --> null
                ^
               cola

El siguiente del Nodo 2 ahora es null.
La cola se actualiza para apuntar al Nodo 2.
El tamaño disminuye en 1.

## 2. Complejidad

buscar(condicion): O(n), porque puede recorrer
todos los nodos para encontrar el dato.

insertarDespuesDe(condicion, dato): O(n), porque
primero debe buscar el nodo donde insertar.

eliminar(condicion): O(n), porque debe buscar el
nodo que se desea eliminar.

Eliminar la cola requiere recorrer la lista porque
cada nodo solamente conoce al siguiente, no al anterior.
Por eso debemos encontrar el nodo que está antes
de la cola para actualizar la referencia.

## 3. Aprendizaje

Aprendí que al eliminar un nodo es importante
actualizar las conexiones para que la lista no
quede cortada.

También aprendí que cabeza, cola y tamaño deben
mantenerse actualizados después de cada operación.


## Minireto 4: Registro clínico por mascota

## ¿Qué implementé?

Creé la clase `RegistroClinico`, que administra un historial independiente para cada mascota.

Cada historial utiliza una lista enlazada. Cuando se registra una atención, el sistema verifica si la mascota ya tiene un historial. Si no existe, crea una lista nueva. Después agrega la atención al final.

También creé `reporte.js`, que carga los datos de Lola, Toby y Mía y muestra sus atenciones, el número de registros, el costo total y su vacunación registrada.

### Comparación: Lista enlazada vs. arreglo

| Operación | Lista enlazada | Arreglo |
| :--- | :--- | :--- |
| **Agregar al final** | `O(1)`, porque tenemos una referencia a la cola | `O(1)` amortizado, usando `push()` |
| **Agregar al inicio** | `O(1)`, porque solo cambiamos la cabeza | `O(n)`, porque hay que desplazar los elementos |
| **Acceder a la atención número *k*** | `O(n)`, porque debemos recorrer los nodos | `O(1)`, porque podemos usar el índice |
| **Buscar una atención** | `O(n)`, porque debemos revisar los nodos | `O(n)`, porque debemos revisar los elementos |
| **Eliminar la primera atención** | `O(1)`, porque cambiamos la cabeza | `O(n)`, porque debemos desplazar los elementos |

## Conclusión general – Día 1: Miniretos 1, 2, 3 y 4
Durante el desarrollo de estos cuatro miniretos trabajé en la construcción de una primera versión del motor de Patitas, utilizando JavaScript y estructuras de datos creadas desde cero.

A lo largo de los ejercicios aprendí cómo funciona un nodo, cómo se conectan varios nodos para formar una lista enlazada y cómo se pueden realizar operaciones como agregar, recorrer, buscar, insertar y eliminar información. También trabajé en la creación de historiales clínicos independientes para cada mascota y en la generación de un reporte con sus atenciones y costos.

Quiero ser completamente honesto sobre mi proceso de aprendizaje: realicé estos trabajos con la ayuda de ChatGPT. Le pedí que me explicara los conceptos, que me mostrara qué código debía escribir, dónde colocarlo y cuál era la función de cada parte. No me limité a pedir las soluciones, también intenté comprender lo que estaba haciendo y por qué se hacía de esa manera.

Sin embargo, reconozco que todavía hay muchas cosas que no comprendo completamente. Algunas explicaciones las entendí y pude relacionarlas con el funcionamiento del proyecto, pero otras todavía me generan dudas. Me he dado cuenta de que aún no estoy suficientemente familiarizado con los ciclos, las funciones, las condiciones y la sintaxis general de JavaScript. En ocasiones puedo seguir las instrucciones y reconocer lo que hace un código, pero todavía me cuesta construirlo por mi cuenta sin ayuda.


También considero importante mencionar que uno de los obstáculos que ha dificultado mi aprendizaje es la falta de tiempo para consultar y estudiar por mi cuenta los temas que todavía no domino. La cantidad de miniretos y los plazos cortos de entrega hacen que muchas veces deba concentrarme en cumplir con los requisitos y entregar las actividades a tiempo. Aunque esto me ha permitido avanzar y completar los ejercicios, siento que no siempre tengo la oportunidad de dedicarle el tiempo necesario a comprender a profundidad cada concepto, practicarlo y resolver mis propias dudas. En ocasiones termino priorizando que el código funcione y que la entrega esté completa, en lugar de alcanzar el nivel de aprendizaje que realmente quisiera. Considero que necesito más tiempo para repasar los fundamentos, practicar sin tanta presión y consolidar los conocimientos, porque mi intención no es solamente cumplir con las entregas, sino desarrollar las habilidades necesarias para programar de manera autónoma.

## Minireto 5

### Minireto 5 – Implementación de una cola FIFO

**Implementación**

Para este minireto construí una cola utilizando la clase `Nodo` que había desarrollado anteriormente. La cola utiliza dos referencias: `frente`, que indica el primer elemento, y `final`, que indica el último.

Implementé los métodos `encolar`, `desencolar`, `verFrente`, `estaVacia` y `tamanio`. También comprobé los casos en los que la cola está vacía y cuando se retira el último elemento.

**Comparación de rendimiento**

Realicé una comparación entre mi cola enlazada y un arreglo utilizando `push()` y `shift()`, con 100.000 turnos.

| Implementación | Tiempo para encolar | Tiempo para desencolar |
|---|---|---|
| Cola enlazada | [Escribir resultado] | [Escribir resultado] |
| Arreglo | [Escribir resultado] | [Escribir resultado] |

**Complejidad**

En mi cola enlazada, encolar y desencolar tienen complejidad O(1), porque solamente se actualizan las referencias de los nodos.

En el arreglo, `push()` tiene complejidad O(1) amortizado, mientras que `shift()` tiene complejidad O(n), porque debe reorganizar los elementos que quedan después de retirar el primero.

**Conclusión**

Con este ejercicio comprendí que una cola permite atender los turnos en el mismo orden en que llegan. También pude ver por qué es útil utilizar nodos: al desencolar no necesitamos desplazar todos los elementos, sino cambiar la referencia del frente.

La comparación de tiempos me permite observar cómo dos implementaciones pueden resolver el mismo problema, pero tener un rendimiento diferente cuando aumenta la cantidad de datos.

## Minireto 6

## Calcular manualmente el orden de atención

Cada atención dura **20 minutos** y solo hay **un consultorio**. Por lo tanto, una atención no puede comenzar hasta que termine la anterior.

### Llegadas

| Hora de llegada | Mascota | Tipo |
| :--- | :--- | :--- |
| **8:00** | Toby | General |
| **8:05** | Max | General |
| **8:10** | Luna | Urgencia |
| **8:20** | Simón | General |
| **8:25** | Kira | Urgencia |
| **8:40** | Nala | General |
| **9:00** | Rocky | Urgencia |

### Simulación paso a paso

1. **8:00:** llega **Toby**. Como el consultorio está libre, comienza inmediatamente y termina a las **8:20**.
2. **8:20:** ya esperan **Max**, **Luna** y **Simón**. Como **Luna** es urgencia, comienza ella y termina a las **8:40**.
3. **8:40:** **Kira** ya llegó y es urgencia. Comienza **Kira** y termina a las **9:00**.
4. **9:00:** llega **Rocky**, que también es urgencia. Tiene prioridad sobre los generales que esperan, así que comienza inmediatamente y termina a las **9:20**.
5. **9:20:** ya no hay urgencias. Comienza **Max** y termina a las **9:40**.
6. **9:40:** comienza **Simón** y termina a las **10:00**.
7. **10:00:** comienza **Nala** y termina a las **10:20**.

### Resultado manual

| Orden | Mascota | Llegada | Inicio de atención | Espera |
| :--- | :--- | :--- | :--- | :--- |
| **1** | Toby | 8:00 | 8:00 | `0 min` |
| **2** | Luna | 8:10 | 8:20 | `10 min` |
| **3** | Kira | 8:25 | 8:40 | `15 min` |
| **4** | Rocky | 9:00 | 9:00 | `0 min` |
| **5** | Max | 8:05 | 9:20 | `75 min` |
| **6** | Simón | 8:20 | 9:40 | `80 min` |
| **7** | Nala | 8:40 | 10:00 | `80 min` |


Comparación y verificación

Comparé los resultados del programa con los cálculos que había realizado manualmente. El orden de atención y los tiempos obtenidos coincidieron.

No fue necesario realizar correcciones porque la simulación respetó la prioridad de las urgencias y el orden de llegada dentro de cada cola.


## Minireto 7

## Minireto 7 – Pila y sistema de deshacer y rehacer

### Implementación

Para este minireto implementé una pila utilizando la clase `Nodo` que ya había creado. Elegí esta implementación porque me permite agregar y retirar elementos desde el tope sin recorrer la estructura.

Después creé la clase `Editor`, que trabaja sobre el registro clínico y utiliza dos pilas: una para guardar las acciones que se pueden deshacer y otra para guardar las acciones que se pueden rehacer.

### Prueba de la secuencia

Realicé la secuencia solicitada: agregar A, agregar B, eliminar A, deshacer, deshacer, rehacer, agregar C y rehacer.

| Paso | Acción | Historial | Pila deshacer | Pila rehacer |
| ---: | :--- | :--- | :--- | :--- |
| **1** | Agregar A | A | Agregar A | Vacía |
| **2** | Agregar B | A, B | Agregar B, Agregar A | Vacía |
| **3** | Eliminar A | B | Eliminar A, Agregar B, Agregar A | Vacía |
| **4** | Deshacer | A, B | Agregar B, Agregar A | Eliminar A |
| **5** | Deshacer | A | Agregar A | Agregar B, Eliminar A |
| **6** | Rehacer | A, B | Agregar B, Agregar A | Eliminar A |
| **7** | Agregar C | A, B, C | Agregar C, Agregar B, Agregar A | Vacía |
| **8** | Rehacer | A, B, C | Agregar C, Agregar B, Agregar A | Vacía |

### Verificación

El resultado final fue el esperado: el historial conserva A, B y C. El último intento de rehacer no modifica nada porque la acción nueva de agregar C había vaciado la pila de rehacer.

### Complejidad

Las operaciones principales de la pila tienen complejidad `O(1)`, porque trabajan directamente con el nodo que está en el tope.


## Minireto 8 – Integración del motor Patitas v0.2

### Integración

En este minireto integré las estructuras de datos que había desarrollado anteriormente para simular el funcionamiento de la recepción de la veterinaria.

La simulación utiliza dos colas para organizar las llegadas, respeta la prioridad de las urgencias y atiende una mascota cada 20 minutos. Cuando termina una atención, su información se registra en el historial clínico correspondiente mediante el `Editor`.

### Corrección de un error

También simulé un error de la recepcionista: registré una atención en el historial de una mascota equivocada. Después utilicé la función deshacer para eliminar ese registro incorrecto y agregué la atención al historial de la mascota correcta.

### Reporte de atención

| Orden | Mascota | Hora de llegada | Hora de atención | Espera |
| :--- | :--- | :--- | :--- | :--- |
| **1** | Toby | 8:00 | 8:00 | `0 min` |
| **2** | Luna | 8:10 | 8:20 | `10 min` |
| **3** | Kira | 8:25 | 8:40 | `15 min` |
| **4** | Rocky | 9:00 | 9:00 | `0 min` |
| **5** | Max | 8:05 | 9:20 | `75 min` |
| **6** | Simón | 8:20 | 9:40 | `80 min` |
| **7** | Nala | 8:40 | 10:00 | `80 min` |

### Promedios de espera

* **Urgencias:** `8,33` minutos.
* **Generales:** `58,75` minutos.

### Estructuras de datos del motor

| Estructura | Principio | Uso en Patitas | Complejidad principal |
| :--- | :--- | :--- | :--- |
| **Nodo** | Enlace secuencial | Almacena datos y conexiones | Crear: `O(1)` |
| **Lista enlazada** | Secuencial | Historiales clínicos | Agregar al inicio/final: `O(1)`; buscar y eliminar: `O(n)` |
| **Cola** | FIFO | Organiza los turnos | Encolar y desencolar: `O(1)` |
| **Recepción** | FIFO con prioridad | Separa urgencias y generales | Registrar y llamar: `O(1)` |
| **Pila** | LIFO | Guarda acciones para deshacer y rehacer | Apilar y desapilar: `O(1)` |
| **Editor** | LIFO mediante dos pilas | Corrige registros clínicos | Agregar: `O(1)` más vaciado de rehacer; eliminar: `O(n)` |

### Validación

La simulación permitió comprobar el orden de atención, el registro de las atenciones terminadas y la corrección de un registro equivocado. También comprobé que, cuando no hay mascotas esperando, el sistema muestra un mensaje y no falla.


## Minireto 9: Catálogo de servicios anidado

## contarServicios(categoria)
Caso base (implícito): categoria.subcategorias está vacío ([]). El ciclo for...of no ejecuta iteraciones adicionales y la función devuelve únicamente la cantidad de servicios directos de categoria (categoria.servicios.length).

Reducción: en cada llamada recursiva se pasa una subcategoría sub de categoria.subcategorias, acercándonos a categorías hoja sin subcategorías.

Combinación: se suman los servicios propios de categoria más el total acumulado devuelto por contarServicios(sub) de cada subcategoría.

## listarCatalogo(categoria, nivel = 0)
Caso base (implícito): cuando una categoría no tiene subcategorías (subcategorias vacío), no se generan nuevas llamadas recursivas y termina tras imprimir la categoría actual y sus servicios directos.

Reducción: cada llamada recursiva desciende un nivel (nivel + 1) sobre cada sub de categoria.subcategorias.

Combinación: se imprime primero la categoría con sangría proporcional a nivel, luego sus servicios con mayor sangría y finalmente se invoca listarCatalogo(sub, nivel + 1) para cada subcategoría.

## profundidad(categoria)
Caso base (implícito): si categoria.subcategorias está vacío, no entra al ciclo for...of y devuelve 1 (la categoría misma cuenta como 1 nivel).

Reducción: se evalúa recursivamente profundidad(sub) para cada subcategoría sub dentro de categoria.subcategorias.

Combinación: se calcula el máximo de profundidad entre todas las subcategorías (maxSub) y se suma 1 por el nivel de la categoría actual (1 + maxSub).

## Minireto 10
Error común en precioPaquete: aplicar el descuento del 10 % (* 0.9) dentro de cada llamada recursiva en lugar de sumar primero todos los servicios de la rama y aplicar el descuento una sola vez al final.

Por qué es incorrecto y qué devuelve con números
Si se multiplica por 0.9 en cada nivel al regresar de la recursión, el descuento se acumula (capitaliza a la baja) en cada subcategoría y categoría padre, alterando el precio del paquete.

Tomemos Cirugías (total real sin descuento = $780.000):

Esterilización: Gata ($280.000) + Perra ($350.000) = $630.000

Limpieza dental: Con anestesia ($150.000) = $150.000

Total bruto de Cirugías: $630.000 + $150.000 = $780.000

Cálculo correcto (precioPaquete): $780.000 × 0.9 = $702.000 (descuento único del 10 % = $78.000).

Si por error aplicamos * 0.9 en cada paso recursivo:

En Esterilización: $630.000 × 0.9 = $567.000

En Limpieza dental: $150.000 × 0.9 = $135.000

Al subir a Cirugías y volver a aplicar * 0.9: ($567.000 + $135.000) × 0.9 = $702.000 × 0.9 = $631.800

En lugar de $702.000, el error devolvería $631.800 (un descuento efectivo del 19 % en lugar del 10 % acordado).

 ## Nota sobre el minireto: por los tiempos de entrega, otra vez me apoyé en una IA para resolver el minireto y, sobre todo, para que me lo explicara paso a paso. Me sirvió para entender la lógica y avanzar a tiempo en la entrega del minireto. En vacaciones planeo estudiar más algoritmia ya que me tuve que apoyar mucho en IA debido a que no he tenido tiempo suficiente para interiorizar los conocimientos por hacer los miniretos mientras aprendo.

 ## Minireto 11:

 Por qué imprimirAlReves() funciona sin arreglos ni pilas explícitas: cada llamada imprimirDesde(nodo.siguiente) apila un marco de activación en la pila de llamadas (LIFO) antes de ejecutar console.log(nodo.dato). Al llegar a null, los marcos se desapilan en orden inverso, mostrando primero la atención más reciente.

Causa del desbordamiento con 100.000 nodos: la recursión consume espacio de pila O(n) (un marco por nodo). Al superar el límite de profundidad de la pila de llamadas de V8/Node.js, se lanza RangeError: Maximum call stack size exceeded.

| Operación | Iterativa (Tiempo) | Iterativa (Memoria) | Recursiva (Tiempo) | Recursiva (Memoria) | Decisión oficial en Patitas |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `tamanio` | `O(n)` | `O(1)` | `O(n)` | `O(n)` | Iterativa — evita riesgo de desbordamiento en historiales largos. |
| `costoTotal` | `O(n)` | `O(1)` | `O(n)` | `O(n)` | Iterativa — misma `O(n)` en tiempo, pero sin costo extra de pila. |
| `buscar` | `O(n)` | `O(1)` | `O(n)` | `O(n)` | Iterativa — más segura y predecible en memoria. |
| `imprimirAlReves` | `O(n)` | `O(n)` (pila/arreglo) | `O(n)` | `O(n)` (pila de llamadas) | Recursiva (en historiales cortos) o iterativa con pila explícita si se requiere control estricto de memoria. |

## Cierre del proyecto — Motor Patitas v1.0

### Resumen de los 12 MiniRetos y decisiones de diseño

| MiniReto | Qué se construyó | Estructura / Técnica elegida | Por qué se eligió |
| :--- | :--- | :--- | :--- |
| **1** | Base del modelo y `Nodo` | Clase `Nodo` (`dato`, `siguiente`) | Unidad mínima enlazada en `O(1)` que permite construir listas, colas y pilas sin depender de arreglos nativos. |
| **2** | `ListaEnlazada` base | Lista simplemente enlazada con `cabeza`, `cola` y `tamanio` | Inserción al inicio y al final en `O(1)` y tamaño en `O(1)` sin desplazar elementos en memoria. |
| **3** | Operaciones de `ListaEnlazada` (`buscar`, `insertarDespuesDe`, `eliminar`) | Recorrido lineal con punteros `actual` y `anterior` | Permite modificar cualquier punto del historial manteniendo la integridad de los enlaces y de `cola`. |
| **4** | `RegistroClinico` (historiales por mascota) | Colección de `ListaEnlazada` por mascota | Aísla el historial de cada paciente para evitar mezclar datos y crecer dinámicamente según las atenciones. |
| **5** | `Cola` de atención | Cola **FIFO** sobre `Nodo` / lista enlazada | Garantiza atención en estricto orden de llegada con `encolar` y `desencolar` en `O(1)`. |
| **6** | `Recepcion` con prioridad de urgencias | Dos colas FIFO (urgencias y general) | Mantiene `O(1)` en registro y llamado, atendiendo siempre urgencias primero sin necesidad de reordenar. |
| **7** | `Pila` de acciones | Pila **LIFO** sobre `Nodo` | Permite acceder siempre a la última acción realizada con `apilar` y `desapilar` en `O(1)`. |
| **8** | `Editor` con deshacer y rehacer | Dos pilas (`pilaDeshacer` y `pilaRehacer`) | Modela el historial de cambios en `O(1)` para revertir y reaplicar acciones; al registrar una nueva acción se vacía `pilaRehacer` para evitar inconsistencias. |
| **9** | Catálogo jerárquico (`contarServicios`, `listarCatalogo`, `profundidad`) | Árbol de objetos anidados + recursión con `for...of` | Resuelve jerarquías de profundidad variable de forma natural con caso base implícito (sin subcategorías). |
| **10** | Búsquedas, rutas, paquetes y rangos en `catalogo` | Recursión con retorno temprano y función auxiliar separada | Detiene la búsqueda en cuanto halla el servicio, arma la ruta en un arreglo y aplica el 10 % de descuento **una sola vez** al final (evitando el descuento compuesto). |
| **11** | `ListaEnlazada` recursiva (`tamanioRecursivo`, `costoTotalRecursivo`, `buscarRecursivo`, `imprimirAlReves`) | Recursión sobre nodos (`nodo === null`) | Demostró que la pila de llamadas (LIFO) invierte el orden sin estructuras extra, pero tiene costo espacial `O(n)` y lanza `RangeError` con 100.000 nodos. Por seguridad, en producción se mantienen las versiones iterativas. |
| **12** | Empaquetado v1.0 (`demo.js`, `pruebas/todo.js`, `README.md`, `BITACORA.md`) | Separación en `src/estructuras/` y `src/dominio/` + pruebas `OK`/`FALLA` | Desacopla las estructuras reutilizables de la lógica de la clínica, facilita el mantenimiento y permite ejecutar toda la demo con un solo comando. |

### Conclusiones clave de la semana
- **Tiempo vs. memoria en recursión:** las funciones recursivas sobre el catálogo son ideales porque la profundidad del árbol es pequeña (`O(h)`). En cambio, en `ListaEnlazada` lineal, la versión recursiva consume `O(n)` en la pila de llamadas y puede desbordarla con listas grandes (100.000 nodos → `RangeError: Maximum call stack size exceeded`).
- **Separación de responsabilidades:** dividir `src/` en `estructuras/` y `dominio/` permitió que `Recepcion`, `Editor` y `RegistroClinico` reutilicen `Cola`, `Pila` y `ListaEnlazada` sin duplicar lógica.
Nota de cierre: por falta de tiempo para estudiar y practicar lo suficiente, no he podido interiorizar del todo los temas como para escribir cada función completamente a mano, por lo que me apoyé en una IA para resolver los miniretos. Aun así, le pedí que me explicara cada función y cada decisión de diseño