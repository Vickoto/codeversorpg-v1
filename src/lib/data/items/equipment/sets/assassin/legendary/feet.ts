/**
 * @fileOverview Botas legendarias del Asesino.
 */

import type { EquipmentItem } from '@/lib/types';

export const BOTAS_SENDERO_OCULTO: EquipmentItem = {
    id: 'set-assassin-feet',
    nombre: 'Botas del Sendero Oculto',
    stats: { 'agilidad': '+12', 'movimiento': '+1' },
    type: 'pies',
    class: 'assassin',
    rarity: 'legendary',
    precioCompra: 15000,
    precioVenta: 3750,
};
