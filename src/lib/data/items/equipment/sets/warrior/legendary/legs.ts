/**
 * @fileOverview Grebas legendarias del Guerrero.
 */

import type { EquipmentItem } from '@/lib/types';

export const GREBAS_TERREMOTO: EquipmentItem = {
    id: 'set-warrior-legs',
    nombre: 'Grebas del Terremoto',
    stats: { 'vitalidad': '+15', 'constitucion': '+10' },
    type: 'piernas',
    class: 'warrior',
    rarity: 'legendary',
    precioCompra: 28000,
    precioVenta: 7000,
};
