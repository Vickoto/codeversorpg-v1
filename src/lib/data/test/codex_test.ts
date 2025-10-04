
/**
 * @fileOverview Define los Códices de Prueba para la simulación.
 */

import type { EquipmentItem } from '@/lib/types';

export const CODEX_NOVATO_PRUEBA: EquipmentItem = {
    id: 'codex-novice-test',
    nombre: 'Codex del Novato (Prueba)',
    stats: { info: 'El alma de un aventurero que recién comienza.' },
    type: 'codex',
    class: 'any',
    rarity: 'common',
    precioCompra: 0,
    precioVenta: 0,
};

export const CODEX_GUERRERO_PRUEBA: EquipmentItem = {
    id: 'codex-warrior-test',
    nombre: 'Codex del Guerrero (Prueba)',
    stats: { info: 'El alma de un maestro de la espada y el escudo.' },
    type: 'codex',
    class: 'warrior',
    rarity: 'uncommon',
    precioCompra: 0,
    precioVenta: 0,
};

export const CODEX_MAGO_PRUEBA: EquipmentItem = {
    id: 'codex-mage-test',
    nombre: 'Codex del Mago (Prueba)',
    stats: { info: 'El alma de un erudito de las artes arcanas.' },
    type: 'codex',
    class: 'mage',
    rarity: 'uncommon',
    precioCompra: 0,
    precioVenta: 0,
};

export const CODEX_SACERDOTE_PRUEBA: EquipmentItem = {
    id: 'codex-priest-test',
    nombre: 'Codex del Sacerdote (Prueba)',
    stats: { info: 'El alma de un canalizador de poder divino.' },
    type: 'codex',
    class: 'priest',
    rarity: 'uncommon',
    precioCompra: 0,
    precioVenta: 0,
};

export const CODEX_GUARDABOSQUES_PRUEBA: EquipmentItem = {
    id: 'codex-ranger-test',
    nombre: 'Codex del Guardabosques (Prueba)',
    stats: { info: 'El alma de un cazador silencioso y letal.' },
    type: 'codex',
    class: 'ranger',
    rarity: 'uncommon',
    precioCompra: 0,
    precioVenta: 0,
};

export const CODEX_ASESINO_PRUEBA: EquipmentItem = {
    id: 'codex-assassin-test',
    nombre: 'Codex del Asesino (Prueba)',
    stats: { info: 'El alma de quien camina entre las sombras.' },
    type: 'codex',
    class: 'assassin',
    rarity: 'uncommon',
    precioCompra: 0,
    precioVenta: 0,
};


export const ALL_TEST_CODEX = [
    CODEX_NOVATO_PRUEBA,
    CODEX_GUERRERO_PRUEBA,
    CODEX_MAGO_PRUEBA,
    CODEX_SACERDOTE_PRUEBA,
    CODEX_GUARDABOSQUES_PRUEBA,
    CODEX_ASESINO_PRUEBA,
];
