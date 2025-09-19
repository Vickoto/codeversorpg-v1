/**
 * @fileOverview Define los guantes del juego.
 */
import type { EquipmentItem } from '@/lib/types';

export const VANGUARD_RECRUIT_GLOVES: EquipmentItem = {
    id: 'novice-str-gloves',
    nombre: 'Guantes de Vanguardia de Recluta',
    stats: {
        'fuerza': '+1',
    },
    type: 'guantes',
    class: 'novice',
    rarity: 'common',
    precioCompra: 110,
    precioVenta: 27,
};

export const ALL_GLOVES_ARMOR = [VANGUARD_RECRUIT_GLOVES];
