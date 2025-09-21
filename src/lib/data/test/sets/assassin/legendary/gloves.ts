/**
 * @fileOverview Guantes legendarios del Asesino.
 */

import type { EquipmentItem } from '@/lib/types';

export const GUANTES_CARICIA_LETAL: EquipmentItem = {
    id: 'set-assassin-gloves',
    nombre: 'Guantes de la Caricia Letal',
    stats: { 'destreza': '+15', 'dañoCritico': '+20%' },
    type: 'guantes',
    class: 'assassin',
    rarity: 'legendary',
    precioCompra: 18000,
    precioVenta: 4500,
};
