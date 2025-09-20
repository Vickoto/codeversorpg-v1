/**
 * @fileOverview Define los Códices del Alma de PRUEBA.
 * Estos ítems solo deben usarse en el entorno de simulación.
 */

import type { EquipmentItem } from '@/lib/types';

export const CODEX_NOVATO_PRUEBA: EquipmentItem = {
    id: 'codex-novice-test',
    nombre: 'Códex del Novato (Prueba)',
    stats: {
        'info': 'El alma de un aventurero que recién comienza su viaje.',
    },
    type: 'codex',
    class: 'any',
    rarity: 'common',
    precioCompra: 0,
    precioVenta: 0,
};

export const CODEX_GUERRERO_PRUEBA: EquipmentItem = {
    id: 'codex-warrior-test',
    nombre: 'Códex del Guerrero (Prueba)',
    stats: {
        'info': 'El alma de un maestro de la espada y el escudo.',
    },
    type: 'codex',
    class: 'warrior',
    rarity: 'uncommon',
    precioCompra: 0,
    precioVenta: 0,
};

export const CODEX_MAGO_PRUEBA: EquipmentItem = {
    id: 'codex-mage-test',
    nombre: 'Códex del Mago (Prueba)',
    stats: {
        'info': 'El alma de un erudito de las artes arcanas.',
    },
    type: 'codex',
    class: 'mage',
    rarity: 'uncommon',
    precioCompra: 0,
    precioVenta: 0,
};

export const ALL_TEST_CODEX = [
    CODEX_NOVATO_PRUEBA,
    CODEX_GUERRERO_PRUEBA,
    CODEX_MAGO_PRUEBA,
];
