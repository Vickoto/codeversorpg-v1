/**
 * @fileOverview Armadura de pecho legendaria del Mago.
 */

import type { EquipmentItem } from '@/lib/types';

export const TOGAS_INFINITO: EquipmentItem = {
    id: 'set-mage-chest',
    nombre: 'Togas del Infinito',
    stats: { 'inteligencia': '+25', 'defensaMagica': '+15%' },
    type: 'pecho',
    class: 'mage',
    rarity: 'legendary',
    precioCompra: 32000,
    precioVenta: 8000,
};
