/**
 * @fileOverview Botas legendarias del Mago.
 */

import type { EquipmentItem } from '@/lib/types';

export const ZAPATILLAS_TEJIDO_ESTELAR: EquipmentItem = {
    id: 'set-mage-feet',
    nombre: 'Zapatillas de Tejido Estelar',
    stats: { 'inteligencia': '+12', 'agilidad': '+5' },
    type: 'pies',
    class: 'mage',
    rarity: 'legendary',
    precioCompra: 16000,
    precioVenta: 4000,
};
