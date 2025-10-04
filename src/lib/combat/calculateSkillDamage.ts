
import type { Skill, Personaje } from "../types";

/**
 * Calcula daño total de una skill:
 * total = sum_{hit}(baseForLevel + sum(stat * ratio)) y aplica crítico por golpe.
 * Devuelve desglose por golpes y total.
 */
export function calculateSkillDamage(skill: Skill, skillLevel: number, personaje: Personaje) {
  const hits = skill.hits || 1;
  const base = skill.baseDamage?.[skillLevel] ?? 0;
  const resultados: { dmg: number; isCrit: boolean }[] = [];

  const critChance = personaje.atributos?.critChance ?? 0;
  const critMult = personaje.atributos?.critMultiplier ?? 1.5;

  for (let i = 0; i < hits; i++) {
    let dmg = base;
    if (skill.scaling) {
      for (const s of skill.scaling) {
        const statVal = (personaje.atributos as any)[s.stat] ?? 0;
        dmg += statVal * s.ratio;
      }
    }

    // proceso de crítico (aquí determinístico para pruebas: lo dejamos aleatorio en sim real)
    const isCrit = Math.random() < (critChance / 100);
    if (isCrit) dmg = Math.floor(dmg * critMult);

    resultados.push({ dmg: Math.floor(dmg), isCrit });
  }

  const total = resultados.reduce((a, b) => a + b.dmg, 0);
  return { golpes: resultados, total };
}
