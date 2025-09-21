/**
 * @fileOverview Botas legendarias del Guardabosques.
 */

import type { EquipmentItem } from '@/lib/types';

export const BOTAS_RASTRO_FANTASMA: EquipmentItem = {
    id: 'set-ranger-feet',
    nombre: 'Botas del Rastro Fantasma',
    stats: { 'agilidad': '+15', 'movimiento': '+2' },
    type: 'pies',
    class: 'ranger',
    rarity: 'legendary',
    precioCompra: 17000,
    precioVenta: 4250,
};
