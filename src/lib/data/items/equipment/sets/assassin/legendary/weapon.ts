/**
 * @fileOverview Arma legendaria del Asesino.
 */

import type { EquipmentItem } from '@/lib/types';

export const DAGAS_SILENCIO: EquipmentItem = {
    id: 'set-assassin-weapon',
    nombre: 'Dagas del Silencio',
    stats: {
        'Daño': '80-110',
        'agilidad': '+25',
        'probCritico': '+10%',
        'Efecto': 'Recupera 5% de Energía por golpe básico.',
    },
    type: 'arma',
    class: 'assassin',
    rarity: 'legendary',
    precioCompra: 50000,
    precioVenta: 12500,
};
