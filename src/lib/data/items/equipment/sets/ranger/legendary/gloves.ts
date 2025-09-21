/**
 * @fileOverview Guantes legendarios del Guardabosques.
 */

import type { EquipmentItem } from '@/lib/types';

export const GUANTELETES_TIRO_CERTERO: EquipmentItem = {
    id: 'set-ranger-gloves',
    nombre: 'Guanteletes de Tiro Certero',
    stats: { 'destreza': '+18', 'probCritico': '+5%' },
    type: 'guantes',
    class: 'ranger',
    rarity: 'legendary',
    precioCompra: 19000,
    precioVenta: 4750,
};
