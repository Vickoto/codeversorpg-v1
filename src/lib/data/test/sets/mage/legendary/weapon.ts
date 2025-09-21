/**
 * @fileOverview Arma legendaria del Mago.
 */

import type { EquipmentItem } from '@/lib/types';

export const BASTON_VACIO_ARCANO: EquipmentItem = {
    id: 'set-mage-weapon',
    nombre: 'Bastón del Vacío Arcano',
    stats: {
        'Daño Mágico': '100-150',
        'inteligencia': '+30',
        'manaMax': '+150',
        'Efecto': 'Recupera 5% de Maná por golpe básico.',
    },
    type: 'armaDosManos',
    class: 'mage',
    rarity: 'legendary',
    precioCompra: 55000,
    precioVenta: 13750,
};
