/**
 * @fileOverview Arma legendaria del Guardabosques.
 */

import type { EquipmentItem } from '@/lib/types';

export const ARCO_SUSURRO_VIENTO: EquipmentItem = {
    id: 'set-ranger-weapon',
    nombre: 'Arco "Susurro del Viento"',
    stats: {
        'Daño': '90-130',
        'destreza': '+30',
        'velocidadAtaque': '+10%',
        'Efecto': 'Recupera 6% de Energía por golpe básico.',
    },
    type: 'armaDosManos',
    class: 'ranger',
    rarity: 'legendary',
    precioCompra: 54000,
    precioVenta: 13500,
};
