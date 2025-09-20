/**
 * @fileOverview Define los Códices del Alma de PRUEBA (Almas).
 * Estos ítems solo deben usarse en el entorno de simulación.
 */

import type { EquipmentItem } from '@/lib/types';

export const CODEX_NOVATO_PRUEBA: EquipmentItem = {
    id: 'codex-novice-test',
    nombre: 'Alma del Novato (Prueba)',
    stats: {
        'info': 'Un alma rebosante de potencial infinito.',
    },
    type: 'codex',
    class: 'any', // Puede ser equipado por cualquiera
    rarity: 'common',
    precioCompra: 0,
    precioVenta: 0,
};

export const CODEX_GUERRERO_PRUEBA: EquipmentItem = {
    id: 'codex-warrior-test',
    nombre: 'Alma del Guerrero (Prueba)',
    stats: {
        'info': 'Un alma forjada en el fragor de mil batallas.',
    },
    type: 'codex',
    class: 'warrior',
    rarity: 'uncommon',
    precioCompra: 0,
    precioVenta: 0,
};

export const CODEX_MAGO_PRUEBA: EquipmentItem = {
    id: 'codex-mage-test',
    nombre: 'Alma del Mago (Prueba)',
    stats: {
        'info': 'Un alma que resuena con el poder arcano del universo.',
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
