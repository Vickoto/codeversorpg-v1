/**
 * @fileOverview Yelmo legendario del Guerrero.
 */

import type { EquipmentItem } from '@/lib/types';

export const YELMO_OBSIDIANA_INEXORABLE: EquipmentItem = {
    id: 'set-warrior-head',
    nombre: 'Yelmo de Obsidiana Inexorable',
    stats: { 'fuerza': '+15', 'vitalidad': '+10' },
    type: 'cabeza',
    class: 'warrior',
    rarity: 'legendary',
    precioCompra: 25000,
    precioVenta: 6250,
};
