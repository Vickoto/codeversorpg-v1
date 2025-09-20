import { ALL_ACCESSORIES } from './accessories';
import { ALL_WEAPONS } from './weapons';
import { StalwartRecruitSet, VanguardRecruitSet } from './armor';
import { VANGUARD_RECRUIT_GLOVES } from './armor/gloves';
import { RECRUIT_PAULDRONS } from './armor/shoulders';
import { RECRUIT_CLOAK } from './accessories/cloaks';
import { RECRUIT_AMULET } from './accessories/amulets';
import { RECRUIT_RING } from './accessories/rings';
import { RECRUIT_EARRINGS } from './accessories/earrings';
import { NOVICE_DAGGER } from './weapons/one-handed/daggers';
import { NOVICE_SHIELD } from './weapons/one-handed/shields';
import { NOVICE_SWORD } from './weapons/one-handed/swords';
import { NOVICE_2H_SWORD } from './weapons/two-handed/greatswords';
import type { EquipmentItem } from '@/lib/types';

export * from './codex';

export const NoviceGear = [
  ...StalwartRecruitSet, 
  ...VanguardRecruitSet, 
  VANGUARD_RECRUIT_GLOVES,
  RECRUIT_PAULDRONS,
  RECRUIT_CLOAK,
  RECRUIT_RING,
  RECRUIT_AMULET,
  RECRUIT_EARRINGS,
  NOVICE_SWORD,
  NOVICE_DAGGER,
  NOVICE_2H_SWORD,
  NOVICE_SHIELD,
];

// --- Arsenal del Arquitecto (Solo para Simulación) ---
export const ARCANE_PRACTICE_STAFF: EquipmentItem = {
    id: 'practice-staff-arcane',
    nombre: 'Bastón de Prácticas Arcano',
    stats: { 'Daño Mágico': '40-60', 'inteligencia': '+15' },
    type: 'armaDosManos', class: 'any', rarity: 'epic', precioCompra: 0, precioVenta: 0
};
export const ARCANE_PRACTICE_ROBES: EquipmentItem = {
    id: 'practice-robes-arcane',
    nombre: 'Togas de Prácticas Arcanas',
    stats: { 'defensaMagica': '+50', 'manaMax': '+100' },
    type: 'pecho', class: 'any', rarity: 'epic', precioCompra: 0, precioVenta: 0
};
export const ARCANE_PRACTICE_SET: EquipmentItem[] = [ARCANE_PRACTICE_STAFF, ARCANE_PRACTICE_ROBES];

export const BERSERKER_PRACTICE_AXE: EquipmentItem = {
    id: 'practice-axe-berserker',
    nombre: 'Hacha de Prácticas de Berserker',
    stats: { 'Daño': '60-90', 'fuerza': '+15' },
    type: 'armaDosManos', class: 'any', rarity: 'epic', precioCompra: 0, precioVenta: 0
};
export const BERSERKER_PRACTICE_PLATE: EquipmentItem = {
    id: 'practice-plate-berserker',
    nombre: 'Placas de Prácticas de Berserker',
    stats: { 'defensaFisica': '+80', 'vitalidad': '+20' },
    type: 'pecho', class: 'any', rarity: 'epic', precioCompra: 0, precioVenta: 0
};
export const BERSERKER_PRACTICE_SET: EquipmentItem[] = [BERSERKER_PRACTICE_AXE, BERSERKER_PRACTICE_PLATE];


export { 
  ALL_ACCESSORIES, 
  ALL_WEAPONS,
  StalwartRecruitSet,
  VanguardRecruitSet,
  NOVICE_DAGGER
};
