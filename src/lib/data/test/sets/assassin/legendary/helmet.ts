/**
 * @fileOverview Yelmo legendario del Asesino.
 */

import type { EquipmentItem } from '@/lib/types';

export const CAPUCHA_NOCHE_ETERNA: EquipmentItem = {
    id: 'set-assassin-head',
    nombre: 'Capucha de la Noche Eterna',
    stats: { 'agilidad': '+15', 'destreza': '+10' },
    type: 'cabeza',
    class: 'assassin',
    rarity: 'legendary',
    precioCompra: 20000,
    precioVenta: 5000,
};
