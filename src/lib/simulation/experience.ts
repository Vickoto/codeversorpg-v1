// src/lib/simulation/experience.ts

import { deepCopy } from "../utils/deepCopy";
import type { Personaje, Alma, AttrKey } from "../types";
import { almasDisponibles } from "./souls";


export function gainExperience(personaje: Personaje, expBaseGain = 0, expJobGain = 0) {
  const updated = deepCopy(personaje);

  // --- NIVEL BASE (vida física del cuerpo) ---
  updated.baseExp = (updated.baseExp || 0) + expBaseGain;
  const baseThreshold = getExpRequired(updated.baseLevel, "base");

  if (updated.baseExp >= baseThreshold) {
    updated.baseExp -= baseThreshold;
    updated.baseLevel += 1;
    updated.puntosAtributo = (updated.puntosAtributo || 0) + 1;
  }

  // --- NIVEL DE JOB (alma activa) ---
  if (updated.almaActiva) {
    const almaId = updated.almaActiva.id;
    const alma = updated.almasPoseidas[almaId];

    if (alma) {
      alma.expJob = (alma.expJob || 0) + expJobGain;
      const jobThreshold = getExpRequired(alma.jobLevel, "job");

      if (alma.expJob >= jobThreshold) {
        alma.expJob -= jobThreshold;
        alma.jobLevel += 1;
        alma.jobPoints = (alma.jobPoints || 0) + 1;
      }

      updated.almasPoseidas[almaId] = alma;
    }
  }

  return updated;
}

// --- Función auxiliar para calcular experiencia requerida ---
export function getExpRequired(level: number, type = "base") {
  if (type === "job") return Math.floor(80 * level * 1.1);
  return Math.floor(100 * level * 1.15);
}

// --- Cambio de alma (equipar) ---
export function equipSoul(personaje: Personaje, newSoulId: string) {
  const updated = deepCopy(personaje);

  // Guarda el estado actual del alma activa
  if (updated.almaActiva) {
    const prevSoul = updated.almaActiva;
    updated.almasPoseidas[prevSoul.id] = prevSoul;
  }

  // Equipa la nueva alma
  const newSoul = updated.almasPoseidas[newSoulId] || almasDisponibles.find(a => a.id === newSoulId);
  if (newSoul) {
    updated.almaActiva = newSoul;
  }


  // Restablece los puntos de atributos
  updated.puntosAtributo = updated.baseLevel; // ejemplo: 1 punto por nivel base
  updated.atributos = resetAttributes();

  return updated;
}

// --- Reinicio de atributos del cuerpo ---
function resetAttributes(): Record<AttrKey, number> {
  return {
    fuerza: 1,
    vitalidad: 1,
    agilidad: 1,
    inteligencia: 1,
    destreza: 1,
    suerte: 1,
    constitucion: 1,
  };
}