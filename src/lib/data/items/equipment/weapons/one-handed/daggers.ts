/**
 * @fileOverview Define las dagas del juego.
 */
import type { EquipmentItem } from '@/lib/types';

export const NOVICE_DAGGER: EquipmentItem = {
    id: 'novice-dagger',
    nombre: 'Daga de Recluta',
    stats: {
        'Daño': '2-4',
        'agilidad': '+1',
    },
    type: 'arma',
    class: 'novice',
    rarity: 'common',
};

export const ALL_DAGGERS = [NOVICE_DAGGER];
