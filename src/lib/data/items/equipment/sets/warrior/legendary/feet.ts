/**
 * @fileOverview Botas legendarias del Guerrero.
 */

import type { EquipmentItem } from '@/lib/types';

export const ESCARPES_LEVIATAN: EquipmentItem = {
    id: 'set-warrior-feet',
    nombre: 'Escarpes del Leviatán',
    stats: { 'constitucion': '+15', 'resistenciaAturdimiento': '+20%' },
    type: 'pies',
    class: 'warrior',
    rarity: 'legendary',
    precioCompra: 18000,
    precioVenta: 4500,
};
