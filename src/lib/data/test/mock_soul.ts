
// src/lib/data/test/mock_soul.ts
// Alma canónica de prueba - "El Iniciado"

export const mock_soul = {
  id: "iniciado-001",
  nombre: "El Iniciado",
  baseLevel: 1,
  baseExp: 0,
  baseExpToNext: 100,
  puntosAtributo: 5,

  atributos: {
    fuerza: 10,
    agilidad: 8,
    intelecto: 12,
    vitalidad: 9,
    suerte: 11,
    constitucion: 1, // añadido para que no rompa
    destreza: 1, // añadido para que no rompa
  },

  crecimientoBase: {
    fuerza: 1, agilidad: 1, destreza: 1, inteligencia: 1,
    vitalidad: 1, constitucion: 1, suerte: 1,
  },

  almaActiva: {
    id: "novice-soul",
    nombre: "Alma de Novato",
    jobLevel: 1,
    jobExp: 0,
    jobExpToNext: 50,
    jobPoints: 1,
    skillsActivas: [],
    skillsPasivas: [],
    restriccionesEquip: [],
  },
  almasPoseidas: [],

  equipo: {
    arma: { nombre: "Bastón de Aprendiz", poder: 2 },
    armadura: { nombre: "Túnica Ligera", defensa: 1 },
    accesorio: { nombre: "Amuleto de Centella", bonus: 1 },
  },

  // Estos stats ahora serán derivados
  stats: {}, 

  metadata: {
    origen: "Simulación Primaria",
    estado: "estable",
  },
};
