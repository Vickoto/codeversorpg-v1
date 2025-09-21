/**
 * @fileOverview Pantalones legendarios del Sacerdote.
 */

import type { EquipmentItem } from '@/lib/types';

export const FAJA_FE_INQUEBRANTABLE: EquipmentItem = {
    id: 'set-priest-legs',
    nombre: 'Faja de Fe Inquebrantable',
    stats: { 'vitalidad': '+18', 'resistenciaEstados': '+10%' },
    type: 'piernas',
    class: 'priest',
    rarity: 'legendary',
    precioCompra: 23000,
    precioVenta: 5750,
};
