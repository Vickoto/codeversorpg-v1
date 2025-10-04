/**
 * @file mannequin.ts
 * @description El Maniquí de Simulación: instancia temporal que combina
 * los datos de un personaje con sus almas, habilidades y equipo sin alterar el original.
 */

import { deepCopy } from '@/lib/utils/deepCopy';
import { recalculateStats } from '@/lib/stats/recalculateStats';
import type { Personaje, CharacterSoul, EquipmentItem, Habilidad } from '@/lib/types';

export class SimulationMannequin {
  basePersonaje: Personaje;
  simulated: Personaje;

  constructor(basePersonaje: Personaje) {
    // Crea una copia profunda del personaje real
    this.basePersonaje = basePersonaje;
    this.simulated = deepCopy(basePersonaje);
  }

  /** Equipa un alma sin alterar el personaje real */
  equipSoul(soul: CharacterSoul) {
    this.simulated.almaEquipada = soul.id;
    // Aplicar efectos iniciales del alma
    // La lógica de `recalculateStats` se encargará de esto.
    this.refreshStats();
  }

  /** Cambia el equipo del maniquí */
  equipItem(slot: keyof Personaje['equipo'], item: EquipmentItem | null) {
    if (this.simulated.equipo) {
      this.simulated.equipo[slot] = item ? deepCopy(item) : null;
    }
    this.refreshStats();
  }

  /** Asigna o quita una habilidad */
  setSkill(skill: Habilidad, learned: boolean) {
    if (!this.simulated.habilidadesAprendidas) {
        this.simulated.habilidadesAprendidas = [];
    }
    const idx = this.simulated.habilidadesAprendidas.findIndex((s) => s.habilidadId === skill.id);
    if (learned && idx === -1) this.simulated.habilidadesAprendidas.push({ habilidadId: skill.id, nivelMaestria: 1 });
    if (!learned && idx !== -1) this.simulated.habilidadesAprendidas.splice(idx, 1);
    this.refreshStats();
  }

  /** Refresca los cálculos del maniquí */
  refreshStats() {
    const { stats } = recalculateStats(this.simulated);
    this.simulated.statsDerivadas = stats;
  }

  /** Devuelve los valores actuales (read-only) */
  get snapshot(): Readonly<Personaje> {
    return deepCopy(this.simulated);
  }

  /** Restaura la simulación al estado base */
  reset() {
    this.simulated = deepCopy(this.basePersonaje);
  }
}
