
import type { GenerateChallangeMoodOutput } from '@/ai/schemas';

export type Player = {
  name: string;
  level: number;
  hp: number;
  maxHp: number;
  mana: number;
  maxMana: number;
  avatarUrl: string;
  imageHint: string;
};

export interface Enemy extends GenerateChallangeMoodOutput {
  id: string;
  hp: number;
  maxHp: number;
  avatarUrl: string;
  imageHint: string;
}

export type BattleLogEntry = {
  id: number;
  message: string;
};

export type Personaje = {
  nombre: string;
  apodo: string;
  raza: string;
  clase: string;
  nivel: number;
  xp: number;
  xpSiguienteNivel: number;
  puntosDisponibles: number;
  atributos: {
    VIT: number;
    STR: number;
    AGI: number;
    INT: number;
    DEX: number;
    CON: number;
    LUK: number;
  };
  statsDerivadas: {
    hpActual: number;
    hpMax: number;
    ppActual: number;
    ppMax: number;
    dañoMin: number;
    dañoMax: number;
    probCritico: number;
  };
  equipo: {
    cabeza: { nombre: string; stats: Record<string, string> };
    torso: { nombre: string; stats: Record<string, string> };
    arma: { nombre: string; stats: Record<string, string> };
  };
  logros: string[];
  avatarUrl: string;
  bannerUrl: string;
  imageHint: string;
};
