
/**
 * @fileoverview Define los tipos para los efectos visuales de combate.
 * v2.0: Se añade la propiedad `position` para el anclaje dinámico.
 */

export enum EffectType {
  DAMAGE = "damage",
  HEAL = "heal",
  HOT = "hot",       // heal over time
  DOT = "dot",       // damage over time
  BUFF = "buff",
  DEBUFF = "debuff"
}

export interface Effect {
  id: string;
  value: number;
  type: EffectType;
  source: string;    // nombre de habilidad
  crit?: boolean;    // opcional, para crítico
  position: { x: number; y: number };
}
