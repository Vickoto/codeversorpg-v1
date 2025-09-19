/**
 * @fileOverview Define los amuletos del juego.
 */
import type { EquipmentItem } from '@/lib/types';

export const RECRUIT_AMULET: EquipmentItem = {
    id: 'novice-amulet',
    nombre: 'Amuleto de la Suerte Gastado',
    stats: {
        'suerte': '+1',
    },
    type: 'amuleto',
    class: 'novice',
    rarity: 'common',
    precioCompra: 120,
    precioVenta: 30,
};

export const ALL_AMULETS = [RECRUIT_AMULET];
