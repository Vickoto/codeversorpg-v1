/**
 * @fileOverview Arma legendaria del Guerrero.
 */

import type { EquipmentItem } from '@/lib/types';

export const MANDOBLE_SEGADOR_ENTROPIA: EquipmentItem = {
    id: 'set-warrior-weapon',
    nombre: 'Mandoble "Segador de Entropía"',
    stats: {
        'Daño': '120-180',
        'fuerza': '+30',
        'dañoCritico': '+25%',
        'Efecto': 'Recupera 5% de Energía por golpe básico.',
    },
    type: 'armaDosManos',
    class: 'warrior',
    rarity: 'legendary',
    precioCompra: 60000,
    precioVenta: 15000,
};
