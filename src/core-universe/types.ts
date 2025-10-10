/**
 * @fileOverview El ADN del Universo.
 * Define todas las estructuras de datos críticas.
 */

export type AttrKey = "fuerza" | "agilidad" | "destreza" | "inteligencia" | "vitalidad" | "constitucion" | "suerte";

export type CharacterStats = {
  // atributos primarios
  str: number;
  dex: number;
  agi: number;
  int: number;
  vit: number;
  con: number;
  luk: number;

  // stats derivados
  hp?: number;
  maxHp?: number;
  mp?: number;
  attackSpeed?: number;
  critChance?: number; // % (ej: 10 === 10%)
  critMultiplier?: number; // ej: 1.5
  [key: string]: any;
};

export type Skill = {
  id: string;
  name: string;
  emoji: string;
  damage?: number;
  heal?: number;
  cost?: number;
  target?: 'ally' | 'enemy';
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
