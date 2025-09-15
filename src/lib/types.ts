import type { GenerateChallangeMoodOutput } from '@/ai/flows/generate-challange-mood';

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
