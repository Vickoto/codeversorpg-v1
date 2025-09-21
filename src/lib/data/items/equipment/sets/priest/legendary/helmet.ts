/**
 * @fileOverview Yelmo legendario del Sacerdote.
 */

import type { EquipmentItem } from '@/lib/types';

export const MITRA_VIDA_RADIANT: EquipmentItem = {
    id: 'set-priest-head',
    nombre: 'Mitra de la Vida Radiante',
    stats: { 'inteligencia': '+18', 'vitalidad': '+10' },
    type: 'cabeza',
    class: 'priest',
    rarity: 'legendary',
    precioCompra: 21000,
    precioVenta: 5250,
};
