/**
 * @fileOverview Armadura de pecho legendaria del Asesino.
 */

import type { EquipmentItem } from '@/lib/types';

export const CORAZA_SOMBRA_FUGAS: EquipmentItem = {
    id: 'set-assassin-chest',
    nombre: 'Coraza de Sombra Fugaz',
    stats: { 'agilidad': '+20', 'evasion': '+5%' },
    type: 'pecho',
    class: 'assassin',
    rarity: 'legendary',
    precioCompra: 30000,
    precioVenta: 7500,
};
