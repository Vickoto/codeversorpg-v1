/**
 * @fileoverview Define los tipos para los efectos visuales de combate.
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
}

export interface FloatingEffect extends Effect {
  position: { x: number; y: number };
}
