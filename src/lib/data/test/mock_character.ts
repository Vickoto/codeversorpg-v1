// src/lib/data/test/mock_character.ts

import type { Personaje } from "@/lib/types";

export const mockCharacter: Personaje = {
  id: "char_001",
  nombre: "Aetherion",
  baseLevel: 12,
  baseExp: 780,
  baseExpToNext: 1200,
  puntosAtributo: 12,

  atributos: {
    fuerza: 10,
    vitalidad: 9,
    agilidad: 8,
    inteligencia: 6,
    destreza: 7,
    suerte: 5,
    constitucion: 10,
  },

  crecimientoBase: {
    fuerza: 1,
    vitalidad: 1,
    agilidad: 1,
    inteligencia: 1,
    destreza: 1,
    suerte: 1,
    constitucion: 1,
  },

  // --- ALMAS DISPONIBLES ---
  almasPoseidas: {
    guerrero: {
      id: "guerrero",
      nombre: "Guerrero del Alba",
      jobLevel: 5,
      jobExp: 120,
      jobExpToNext: 500,
      jobPoints: 3,
      skillsActivas: [],
      skillsPasivas: [],
      restriccionesEquip: [],
    },

    mago: {
      id: "mago",
      nombre: "Sabio del Horizonte",
      jobLevel: 1,
      jobExp: 0,
      jobExpToNext: 80,
      jobPoints: 0,
      skillsActivas: [],
      skillsPasivas: [],
      restriccionesEquip: [],
    },
  },

  // --- ALMA ACTIVA ---
  almaActiva: {
    id: "guerrero",
    nombre: "Guerrero del Alba",
    jobLevel: 5,
    jobExp: 120,
    jobExpToNext: 500,
    jobPoints: 3,
    skillsActivas: [],
    skillsPasivas: [],
    restriccionesEquip: [],
  },

  // --- EQUIPO ACTUAL ---
  equipo: {
    arma: { nombre: "Espada de Bronce", poder: 15 },
    armadura: { nombre: "Armadura Ligera", defensa: 8 },
    accesorio: { nombre: "Anillo del Valor", bonus: 3 },
  },

  // --- DATOS DE COMBATE BÁSICOS ---
  stats: {
    hp: 180,
    maxHp: 200,
  },
  
  almaEquipada: "guerrero"
};
