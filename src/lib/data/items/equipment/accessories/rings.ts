/**
 * @fileOverview Define los anillos del juego.
 */
import type { EquipmentItem } from '@/lib/types';

export const RECRUIT_RING: EquipmentItem = {
    id: 'novice-ring',
    nombre: 'Anillo de Cobre Simple',
    stats: {
        'suerte': '+1',
    },
    type: 'anillo',
    class: 'novice',
    rarity: 'common',
    precioCompra: 120,
    precioVenta: 30,
};

export const ALL_RINGS = [RECRUIT_RING];
