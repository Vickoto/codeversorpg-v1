// 🧪 Maniquí de Pruebas — Codeverso v2.1 (formato estandarizado)
export const mockSoul = {
  id: "maniqui_pruebas_001",
  name: "Maniquí de Pruebas",
  level: 10,
  attributes: {
    strength: 15,
    agility: 12,
    intellect: 8,
    vitality: 14,
  },
  stats: {
    hp: 350,
    maxHp: 350,
    energy: 100,
    maxEnergy: 100,
    mana: 50,
    maxMana: 50,
    attack: 42,
    defense: 28,
    speed: 16,
  },
  equipment: {
    weapon: { name: "Espada de Entrenamiento", bonus: { attack: 5 } },
    armor: { name: "Túnica Básica", bonus: { defense: 3 } },
  },
  skills: [
    { name: "Golpe de Prueba", power: 10, cost: 5 },
    { name: "Defensa Simulada", power: 0, cost: 2 },
  ],
};
