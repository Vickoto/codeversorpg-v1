/**
 * @fileOverview El ADN del Universo de la Arena Visual.
 * Define las estructuras de datos esenciales para los componentes visuales.
 * v2.0: Se añade el campo opcional `mountedCreatureSprite`.
 */

export type Skill = {
  id: string;
  name: string;
  emoji: string;
  damage?: number;
  heal?: number;
  cost?: number;
};

export type Character = {
  id: string;
  emoji: string;
  name: string;
  role: string;
  hp: number;
  maxHp: number;
  mp?: number;
  maxMp?: number;
  energy?: number;
  maxEnergy?: number;
  levelLife: number;
  levelJob?: number;
  skills: Skill[];
  mountedCreatureSprite?: string; // URL al sprite de la criatura montada
};

export enum EffectType {
  DAMAGE = "DAMAGE",
  HEAL = "HEAL",
}

export interface Effect {
  id: string;
  value: number;
  type: EffectType;
  source?: string;
  position: { x: number; y: number };
}
