// src/catalogo.js

const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Consultas",
      servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 }
      ],
      subcategorias: [
        {
          nombre: "Especializada",
          servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 }
          ],
          subcategorias: []
        }
      ]
    },
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 }
          ],
          subcategorias: []
        },
        {
          nombre: "Limpieza dental",
          servicios: [
            { nombre: "Con anestesia", precio: 150000 }
          ],
          subcategorias: []
        }
      ]
    },
    {
      nombre: "Vacunas",
      servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 }
      ],
      subcategorias: []
    }
  ],

  contarServicios(categoria = this) {
    let total = categoria.servicios.length;

    for (const subcategoria of categoria.subcategorias) {
      total += this.contarServicios(subcategoria);
    }

    return total;
  },

  listarCatalogo(categoria = this, nivel = 0) {
    const sangria = " ".repeat(nivel * 2);
    const sangriaServicio = " ".repeat((nivel + 1) * 2);

    console.log(`${sangria}${categoria.nombre}`);

    for (const servicio of categoria.servicios) {
      console.log(`${sangriaServicio}- ${servicio.nombre}: $${servicio.precio}`);
    }

    for (const subcategoria of categoria.subcategorias) {
      this.listarCatalogo(subcategoria, nivel + 1);
    }
  },

  profundidad(categoria = this) {
    let maxSubnivel = 0;

    for (const subcategoria of categoria.subcategorias) {
      const subnivel = this.profundidad(subcategoria);
      if (subnivel > maxSubnivel) {
        maxSubnivel = subnivel;
      }
    }

    return 1 + maxSubnivel;
  }
};

// --- Verificación inicial ---
console.log("Total servicios:", catalogo.contarServicios()); // 9
console.log("Servicios en Cirugías:", catalogo.contarServicios(catalogo.subcategorias[1])); // 3
console.log("Profundidad:", catalogo.profundidad()); // 3
catalogo.listarCatalogo();

// --- Agregar subcategoría "Oftalmología" dentro de "Especializada" ---
const consultas = catalogo.subcategorias.find((cat) => cat.nombre === "Consultas");
const especializada = consultas.subcategorias.find((sub) => sub.nombre === "Especializada");

especializada.subcategorias.push({
  nombre: "Oftalmología",
  servicios: [
    { nombre: "Fondo de ojo", precio: 95000 }
  ],
  subcategorias: []
});

// --- Verificación tras agregar la nueva subcategoría ---
console.log("\n--- Después de agregar Oftalmología ---");
console.log("Total servicios:", catalogo.contarServicios()); // 10
console.log("Profundidad:", catalogo.profundidad()); // 4
catalogo.listarCatalogo();

module.exports = { catalogo };