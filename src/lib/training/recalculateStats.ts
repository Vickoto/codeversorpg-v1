// src/lib/training/recalculateStats.ts
import { deepClone } from "@/lib/utils/deepCopy";
import type { SimulationSnapshot } from "@/lib/simulation-core";

export function recalculateStats(soul: SimulationSnapshot, cycle: number): SimulationSnapshot {
  const actualizado = deepClone(soul);

  actualizado.cycle = cycle;

  // 🛡️ BLINDAJE TOTAL: asegurar que las ramas críticas existan siempre
  if (!actualizado.stats) {
    actualizado.stats = { hp: 50, maxHp: 100, mp: 30, maxMp: 100 };
  }
  if (!actualizado.vida) {
    actualizado.vida = { level: 1, exp: 0, maxExp: 100, hp: 80, maxHp: 100 };
  }
   if (!actualizado.alma) {
    actualizado.alma = { level: 1, exp: 0, maxExp: 100, mp: 50, maxMp: 50 };
  }
  if (!actualizado.energia) {
    actualizado.energia = { value: 50, max: 100 };
  }


  // 🩹 Regeneración progresiva de HP y MP
  if (actualizado.vida.hp < actualizado.vida.maxHp) {
    actualizado.vida.hp = Math.min(actualizado.vida.maxHp, actualizado.vida.hp + 0.5);
  }
  if (actualizado.alma.mp < actualizado.alma.maxMp) {
    actualizado.alma.mp = Math.min(actualizado.alma.maxMp, actualizado.alma.mp + 0.3);
  }
  
  // ⚡ Energía: sube lentamente hasta su máximo
  if (actualizado.energia.value < actualizado.energia.max) {
     actualizado.energia.value = Math.min(actualizado.energia.max, actualizado.energia.value + 0.4);
  }

  // 💚 Experiencia de Vida: sube lentamente
  actualizado.vida.exp += 0.6;
  if (actualizado.vida.exp >= actualizado.vida.maxExp) {
    actualizado.vida.level += 1;
    actualizado.vida.exp = 0;
    actualizado.vida.maxExp *= 1.2;
  }

  // 💜 Experiencia de Alma: sube lentamente
  actualizado.alma.exp += 0.4;
  if (actualizado.alma.exp >= actualizado.alma.maxExp) {
    actualizado.alma.level += 1;
    actualizado.alma.exp = 0;
    actualizado.alma.maxExp *= 1.25;
  }
  
  // Asignar los valores calculados a las viejas keys para compatibilidad
  actualizado.stats.hp = actualizado.vida.hp;
  actualizado.stats.maxHp = actualizado.vida.maxHp;
  actualizado.stats.mp = actualizado.alma.mp;
  actualizado.stats.maxMp = actualizado.alma.maxMp;

  return actualizado;
}
