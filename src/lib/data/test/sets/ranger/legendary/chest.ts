/**
 * @fileOverview Armadura de pecho legendaria del Guardabosques.
 */

import type { EquipmentItem } from '@/lib/types';

export const ARMADURA_CUERO_WYVERN: EquipmentItem = {
    id: 'set-ranger-chest',
    nombre: 'Armadura de Cuero de Wyvern',
    stats: { 'agilidad': '+20', 'destreza': '+10' },
    type: 'pecho',
    class: 'ranger',
    rarity: 'legendary',
    precioCompra: 30000,
    precioVenta: 7500,
};
