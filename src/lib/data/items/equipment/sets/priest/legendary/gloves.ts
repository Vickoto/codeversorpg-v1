/**
 * @fileOverview Guantes legendarios del Sacerdote.
 */

import type { EquipmentItem } from '@/lib/types';

export const GUANTES_BENDICION: EquipmentItem = {
    id: 'set-priest-gloves',
    nombre: 'Guantes de la Bendición',
    stats: { 'inteligencia': '+15', 'potenciaCuracion': '+10%' },
    type: 'guantes',
    class: 'priest',
    rarity: 'legendary',
    precioCompra: 19000,
    precioVenta: 4750,
};
