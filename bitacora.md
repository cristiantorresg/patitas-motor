
# Bitácora - Patitas v0.1
    Semana 1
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
