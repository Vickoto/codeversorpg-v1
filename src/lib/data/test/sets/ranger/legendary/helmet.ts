/**
 * @fileOverview Yelmo legendario del Guardabosques.
 */

import type { EquipmentItem } from '@/lib/types';

export const CAPUCHA_OJO_HALCON: EquipmentItem = {
    id: 'set-ranger-head',
    nombre: 'Capucha del Ojo de Halcón',
    stats: { 'destreza': '+20', 'precision': '+5%' },
    type: 'cabeza',
    class: 'ranger',
    rarity: 'legendary',
    precioCompra: 22000,
    precioVenta: 5500,
};
