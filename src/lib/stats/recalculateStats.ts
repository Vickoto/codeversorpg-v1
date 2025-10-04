
// recalculateStats: calcula totals y aplica laws de alma
import type { Personaje, CharacterSoul } from "../types";
import { deepCopy } from "../utils/deepCopy";

/**
 * compute breakdown: esta es una versión simplificada.
 * - Aplica baseStats del alma (si la hay)
 * - Aplica atributos base + equipo (siempre deberíais extenderlo)
 * - Ejecuta laws registradas (flags)
 */
export function recalculateStats(personaje: Personaje, soulsLibrary?: Record<string, CharacterSoul>) {
  const result = deepRecalc(personaje, soulsLibrary);
  return result;
}

function deepRecalc(personaje: Personaje, soulsLibrary?: Record<string, CharacterSoul>) {
  // trabajamos con copia
  const p = deepCopy(personaje) as Personaje;

  // 1) aplicar base del alma si existe
  const soulId = p.almaEquipada;
  const soul = soulsLibrary?.[soulId || ""] || null;
  if (soul?.baseStats) {
    for (const k of Object.keys(soul.baseStats)) {
      (p.atributos as any)[k] = ((p.atributos as any)[k] || 0) + (soul.baseStats as any)[k];
    }
  }

  // 2) ejemplo: aplicación de "growth per vidaLevel" si existe como flag
  if (soul?.laws) {
    for (const law of soul.laws) {
      if (law?.fn) {
        try { law.fn(p, { stage: "postRecalc" }); } catch (e) { console.warn("law failed", law.id, e); }
      } else if (law?.flags?.growthPerLevel) {
        const bonus = law.flags.growthPerLevel; // { all: 15 } o object
        if (typeof bonus === "number") {
          // +bonus a todos
          for (const key of Object.keys(p.atributos)) {
            (p.atributos as any)[key] += bonus * (p.vidaLevel || 0);
          }
        } else if (bonus.all) {
          for (const key of Object.keys(p.atributos)) {
            (p.atributos as any)[key] += bonus.all * (p.vidaLevel || 0);
          }
        }
      }
    }
  }

  // 3) derivar HP/Misc desde atributos (ejemplo simple)
  p.maxHp = (p.maxHp || 50) + (p.atributos.vit || 0) * 10 + (p.atributos.con || 0) * 5;
  p.hp = Math.min(p.hp || p.maxHp, p.maxHp);

  return p;
}
