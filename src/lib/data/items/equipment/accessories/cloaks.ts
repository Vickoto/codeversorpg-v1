/**
 * @fileOverview Define las capas del juego.
 */
import type { EquipmentItem } from '@/lib/types';

export const RECRUIT_CLOAK: EquipmentItem = {
    id: 'novice-cloak',
    nombre: 'Capa de Viajero Desgastada',
    stats: {
        'vitalidad': '+1',
    },
    type: 'capa',
    class: 'novice',
    rarity: 'common',
    precioCompra: 100,
    precioVenta: 25,
};

export const ALL_CLOAKS = [RECRUIT_CLOAK];
