/**
 * @fileOverview Botas legendarias del Sacerdote.
 */

import type { EquipmentItem } from '@/lib/types';

export const SANDALIAS_PEREGRINO: EquipmentItem = {
    id: 'set-priest-feet',
    nombre: 'Sandalias del Peregrino',
    stats: { 'vitalidad': '+12', 'constitucion': '+5' },
    type: 'pies',
    class: 'priest',
    rarity: 'legendary',
    precioCompra: 15000,
    precioVenta: 3750,
};
