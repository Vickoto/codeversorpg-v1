/**
 * @fileOverview Define el set "Baluarte" (Stalwart) para el Novato de prueba.
 * Enfocado en defensa y supervivencia.
 */

import type { EquipmentItem } from '@/lib/types';
import { STALWART_RECRUIT_HELM, STALWART_RECRUIT_ARMOR, STALWART_RECRUIT_GREAVES, STALWART_RECRUIT_BOOTS } from '@/lib/data/items/equipment/armor';
import { NOVICE_DAGGER } from '@/lib/data/items/equipment/weapons/one-handed/daggers';
import { NOVICE_SHIELD } from '@/lib/data/items/equipment/weapons/one-handed/shields';

export const STALWART_RECRUIT_SET: EquipmentItem[] = [
    STALWART_RECRUIT_HELM,
    STALWART_RECRUIT_ARMOR,
    STALWART_RECRUIT_GREAVES,
    STALWART_RECRUIT_BOOTS,
    NOVICE_DAGGER,
    NOVICE_SHIELD,
];
