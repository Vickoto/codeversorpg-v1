/**
 * @fileOverview Guantes legendarios del Guerrero.
 */

import type { EquipmentItem } from '@/lib/types';

export const GUANTELETES_PUÑO_MONTAÑA: EquipmentItem = {
    id: 'set-warrior-gloves',
    nombre: 'Guanteletes del Puño de la Montaña',
    stats: { 'fuerza': '+18', 'constitucion': '+5' },
    type: 'guantes',
    class: 'warrior',
    rarity: 'legendary',
    precioCompra: 20000,
    precioVenta: 5000,
};
