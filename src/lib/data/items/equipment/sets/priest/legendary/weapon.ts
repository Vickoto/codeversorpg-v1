/**
 * @fileOverview Arma legendaria del Sacerdote.
 */

import type { EquipmentItem } from '@/lib/types';

export const CETRO_LUZ_ALBA: EquipmentItem = {
    id: 'set-priest-weapon',
    nombre: 'Cetro de la Luz del Alba',
    stats: {
        'Daño Mágico': '70-100',
        'inteligencia': '+25',
        'potenciaCuracion': '+15%',
        'Efecto': 'Recupera 4% de Maná por golpe básico.',
    },
    type: 'arma',
    class: 'priest',
    rarity: 'legendary',
    precioCompra: 52000,
    precioVenta: 13000,
};
