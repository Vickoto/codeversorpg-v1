/**
 * @fileOverview Define el set "Baluarte" (Stalwart) para el Novato de prueba.
 * Enfocado en defensa y supervivencia.
 */

import type { EquipmentItem } from '@/lib/types';
import { ALL_HEAD_ARMOR, ALL_CHEST_ARMOR, ALL_LEGS_ARMOR, ALL_FEET_ARMOR } from '@/lib/data/items/equipment/armor';
import { NOVICE_DAGGER } from '@/lib/data/items/equipment/weapons/one-handed/daggers';
import { NOVICE_SHIELD } from '@/lib/data/items/equipment/weapons/one-handed/shields';


export const STALWART_RECRUIT_SET: EquipmentItem[] = [
    ALL_HEAD_ARMOR.find(i => i.id === 'novice-tank-head')!,
    ALL_CHEST_ARMOR.find(i => i.id === 'novice-tank-chest')!,
    ALL_LEGS_ARMOR.find(i => i.id === 'novice-tank-legs')!,
    ALL_FEET_ARMOR.find(i => i.id === 'novice-tank-feet')!,
    NOVICE_DAGGER,
    NOVICE_SHIELD,
].filter(Boolean);
