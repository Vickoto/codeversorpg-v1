/**
 * @fileoverview El Grimorio del Alma Base.
 * Define la estructura de datos canónica para el estado inicial
 * de cualquier simulación en el Crisol de Pruebas.
 */
import type { Personaje } from "@/lib/types";

export const baseSnapshot: Partial<Personaje> & { vida: any, alma: any, stats: any } = {
  id: "dummy_001",
  nombre: "Maniquí de Pruebas",
  
  // Nivel del cuerpo
  vida: {
    nivel: 12,
    exp: 48,
    maxExp: 100,
  },
  
  // Nivel del Alma/Job
  alma: {
    nivel: 5,
    exp: 20,
    maxExp: 60,
  },

  // Atributos de combate
  stats: {
    hp: 78,
    maxHp: 100,
    mp: 45,
    maxMp: 80,
    fuerza: 14,
    agilidad: 10,
    inteligencia: 8,
    vitalidad: 13,
    suerte: 6,
    nivelVida: 12, // Duplicado para compatibilidad
    nivelJob: 5,   // Duplicado para compatibilidad
  },
  
  // Experiencia (formato antiguo, para transiciones)
  experience: {
    vidaExp: 48,
    vidaMax: 100,
    almaExp: 20,
    almaMax: 60,
  },

  // Metadata
  meta: {
    objetivo: "Prueba de Sincronización HUD",
    estado: "activo",
  },
};
