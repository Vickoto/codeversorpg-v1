/**
 * @fileOverview Define las hombreras del juego.
 */
import type { EquipmentItem } from '@/lib/types';

export const RECRUIT_PAULDRONS: EquipmentItem = {
    id: 'novice-shoulders',
    nombre: 'Hombreras de Recluta',
    stats: {
        'vitalidad': '+1',
    },
    type: 'hombros',
    class: 'novice',
    rarity: 'common',
};

export const ALL_SHOULDERS_ARMOR = [RECRUIT_PAULDRONS];
