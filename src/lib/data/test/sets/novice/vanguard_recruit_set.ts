/**
 * @fileOverview Define el set "Vanguardista" (Vanguard) para el Novato de prueba.
 * Enfocado en daño físico.
 */

import type { EquipmentItem } from '@/lib/types';
import { ALL_HEAD_ARMOR, ALL_CHEST_ARMOR, ALL_GLOVES_ARMOR, ALL_LEGS_ARMOR, ALL_FEET_ARMOR } from '@/lib/data/items/equipment/armor';
import { NOVICE_2H_SWORD } from '@/lib/data/items/equipment/weapons/two-handed/greatswords';


export const VANGUARD_RECRUIT_SET: EquipmentItem[] = [
    ALL_HEAD_ARMOR.find(i => i.id === 'novice-str-head')!,
    ALL_CHEST_ARMOR.find(i => i.id === 'novice-str-chest')!,
    ALL_GLOVES_ARMOR.find(i => i.id === 'novice-str-gloves')!,
    ALL_LEGS_ARMOR.find(i => i.id === 'novice-str-legs')!,
    ALL_FEET_ARMOR.find(i => i.id === 'novice-str-feet')!,
    NOVICE_2H_SWORD,
].filter(Boolean);
