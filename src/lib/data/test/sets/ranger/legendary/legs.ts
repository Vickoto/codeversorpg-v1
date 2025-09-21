/**
 * @fileOverview Pantalones legendarios del Guardabosques.
 */

import type { EquipmentItem } from '@/lib/types';

export const ZAINOS_CAMINANTE_SILENCIOSO: EquipmentItem = {
    id: 'set-ranger-legs',
    nombre: 'Zainos del Caminante Silencioso',
    stats: { 'agilidad': '+15', 'evasion': '+5%' },
    type: 'piernas',
    class: 'ranger',
    rarity: 'legendary',
    precioCompra: 23000,
    precioVenta: 5750,
};
