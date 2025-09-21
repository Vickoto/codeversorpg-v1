/**
 * @fileOverview Armadura de pecho legendaria del Guerrero.
 */

import type { EquipmentItem } from '@/lib/types';

export const PLACAS_COLOSO_IMBATIBLE: EquipmentItem = {
    id: 'set-warrior-chest',
    nombre: 'Placas del Coloso Imbatible',
    stats: { 'fuerza': '+20', 'vitalidad': '+20', 'defensaFisica': '+15%' },
    type: 'pecho',
    class: 'warrior',
    rarity: 'legendary',
    precioCompra: 35000,
    precioVenta: 8750,
};
