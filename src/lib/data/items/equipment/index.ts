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


export { 
  ALL_ACCESSORIES, 
  ALL_WEAPONS,
  StalwartRecruitSet,
  VanguardRecruitSet,
  NOVICE_DAGGER
};
