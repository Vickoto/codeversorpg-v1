/**
 * @fileOverview Guantes legendarios del Mago.
 */

import type { EquipmentItem } from '@/lib/types';

export const GUANTES_CANALIZACION: EquipmentItem = {
    id: 'set-mage-gloves',
    nombre: 'Guantes de Canalización',
    stats: { 'inteligencia': '+15', 'velocidadLanzamiento': '+10%' },
    type: 'guantes',
    class: 'mage',
    rarity: 'legendary',
    precioCompra: 18000,
    precioVenta: 4500,
};
