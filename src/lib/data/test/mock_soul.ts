// 🧬 Maniquí de Pruebas - Estado de simulación base
// "Nada entra, nada sale": este snapshot es una copia aislada del alma y del cuerpo

export const mockSoulSnapshot = {
  // ⚗️ Identidad del maniquí
  id: "dummy_001",
  name: "Maniquí de Pruebas",
  timestamp: Date.now(),

  // 💠 Niveles
  levels: {
    vida: 12,       // Nivel del cuerpo (vida general)
    alma: 5,        // Nivel del job (alma equipada)
  },

  // ❤️‍🔥 Combate actual
  combat: {
    hpActual: 78,
    hpMax: 100,
    mpActual: 45,
    mpMax: 80,
  },

  // 📘 Experiencia
  experience: {
    vidaExp: 48,
    vidaMax: 100,
    almaExp: 20,
    almaMax: 60,
  },

  // ⚔️ Stats base (futuros breakdowns del motor unificado)
  stats: {
    fuerza: 14,
    agilidad: 10,
    inteligencia: 8,
    vitalidad: 13,
    suerte: 6,
  },

  // 🪶 Etiqueta de job (alma actual)
  alma: {
    nombre: "Guerrero",
    tipo: "Físico",
    afinidad: "Fuerza",
    nivel: 5,
  },

  // 🧩 Meta del bucle de entrenamiento
  meta: {
    objetivo: "Prueba de Sincronización HUD",
    estado: "activo",
  },
};
