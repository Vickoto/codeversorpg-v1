/**
 * @fileOverview Pantalones legendarios del Mago.
 */

import type { EquipmentItem } from '@/lib/types';

export const PANTALONES_FLUJO_MANA: EquipmentItem = {
    id: 'set-mage-legs',
    nombre: 'Pantalones del Flujo de Maná',
    stats: { 'inteligencia': '+18', 'regeneracionMana': '+5' },
    type: 'piernas',
    class: 'mage',
    rarity: 'legendary',
    precioCompra: 24000,
    precioVenta: 6000,
};
