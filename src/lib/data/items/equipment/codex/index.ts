/**
 * @fileOverview Define los Codex del Alma, los ítems que determinan la clase del personaje.
 */

import type { EquipmentItem } from '@/lib/types';

export const CODEX_DEL_NOVATO: EquipmentItem = {
    id: 'codex-novice',
    nombre: 'Codex del Novato',
    stats: {
        'info': 'El alma de un aventurero que recién comienza su viaje.',
    },
    type: 'codex',
    class: 'any',
    rarity: 'common',
    precioCompra: 0,
    precioVenta: 0,
};

export const CODEX_DEL_GUERRERO: EquipmentItem = {
    id: 'codex-warrior',
    nombre: 'Codex del Guerrero',
    stats: {
        'info': 'El alma de un maestro de la espada y el escudo.',
    },
    type: 'codex',
    class: 'warrior',
    rarity: 'uncommon',
    precioCompra: 0,
    precioVenta: 0,
};

// Y así sucesivamente para las otras clases...

export const ALL_CODEX = [
    CODEX_DEL_NOVATO,
    CODEX_DEL_GUERRERO,
];
