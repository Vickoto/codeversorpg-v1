/**
 * @fileOverview Define el set "Vanguardista" (Vanguard) para el Novato de prueba.
 * Enfocado en daño físico.
 */

import type { EquipmentItem } from '@/lib/types';
import { VANGUARD_RECRUIT_HOOD, VANGUARD_RECRUIT_GARB, VANGUARD_RECRUIT_GLOVES, VANGUARD_RECRUIT_LEGGINGS, VANGUARD_RECRUIT_SHOES } from '@/lib/data/items/equipment/armor';
import { NOVICE_2H_SWORD } from '@/lib/data/items/equipment/weapons/two-handed/greatswords';

export const VANGUARD_RECRUIT_SET: EquipmentItem[] = [
    VANGUARD_RECRUIT_HOOD,
    VANGUARD_RECRUIT_GARB,
    VANGUARD_RECRUIT_GLOVES,
    VANGUARD_RECRUIT_LEGGINGS,
    VANGUARD_RECRUIT_SHOES,
    NOVICE_2H_SWORD,
];
