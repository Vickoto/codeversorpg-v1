/**
 * @fileOverview Yelmo legendario del Mago.
 */

import type { EquipmentItem } from '@/lib/types';

export const TIARA_TEJEDOR_HECHIZOS: EquipmentItem = {
    id: 'set-mage-head',
    nombre: 'Tiara del Tejedor de Hechizos',
    stats: { 'inteligencia': '+20', 'manaMax': '+50' },
    type: 'cabeza',
    class: 'mage',
    rarity: 'legendary',
    precioCompra: 22000,
    precioVenta: 5500,
};
