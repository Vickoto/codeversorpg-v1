// src/lib/data/test/mock_soul.ts

export const mockSoul = {
  id: "guerrero",
  nombre: "Guerrero del Alba",
  descripcion: "Un alma forjada en el campo de batalla. Domina la espada y la resistencia física.",

  // Nivel y experiencia del Job
  nivelJob: 5,
  expJob: 120,
  expJobMax: 300,

  // Puntos de Job disponibles para invertir
  puntosJob: 3,

  // Habilidades activas del alma
  habilidadesActivas: [
    {
      id: "golpe_fuerte",
      nombre: "Golpe Fuerte",
      descripcion: "Un ataque físico que inflige daño adicional basado en la fuerza.",
      nivel: 2,
      maxNivel: 5,
      costoSP: 12,
    },
    {
      id: "guardia",
      nombre: "Guardia",
      descripcion: "Reduce el daño físico recibido durante unos segundos.",
      nivel: 1,
      maxNivel: 3,
      costoSP: 8,
    },
  ],

  // Habilidades pasivas del alma
  habilidadesPasivas: [
    {
      id: "resiliencia",
      nombre: "Resiliencia",
      descripcion: "Aumenta la defensa en un 5% por cada nivel.",
      nivel: 1,
      maxNivel: 5,
      efecto: { defensa: 5 },
    },
  ],

  // Restricciones de equipamiento
  restricciones: {
    tipoArma: ["espada", "hacha"],
    tipoArmadura: ["pesada", "ligera"],
  },

  // Afinidad elemental (opcional)
  afinidad: {
    elemento: "tierra",
    bonificacion: "+10% resistencia física",
  },
};
