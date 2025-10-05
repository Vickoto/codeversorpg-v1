// src/lib/data/test/mock_soul.ts
// Alma canónica de prueba - "El Iniciado"

export const mock_soul = {
  id: "iniciado-001",
  nombre: "El Iniciado",
  nivel: 1,

  atributos: {
    fuerza: 10,
    agilidad: 8,
    intelecto: 12,
    vitalidad: 9,
    suerte: 11,
  },

  equipo: {
    arma: { nombre: "Bastón de Aprendiz", poder: 2 },
    armadura: { nombre: "Túnica Ligera", defensa: 1 },
    accesorio: { nombre: "Amuleto de Centella", bonus: 1 },
  },

  stats: {
    HP: 100,
    MaxHP: 100,
    Energía: 30,
    MaxEnergía: 30,
    Maná: 50,
    MaxManá: 50,
  },

  metadata: {
    origen: "Simulación Primaria",
    estado: "estable",
  },
};
