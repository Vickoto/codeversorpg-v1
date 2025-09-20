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

// Se añadirán aquí las almas del Guerrero y Mago cuando se forjen.

export const ALL_TEST_CODEX = [
    CODEX_NOVATO_PRUEBA,
];
