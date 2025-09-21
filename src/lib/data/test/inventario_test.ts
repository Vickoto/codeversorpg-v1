/**
 * @fileOverview Define el inventario inicial para el Maniquí de Pruebas.
 * Contiene todas las almas de prueba y un paquete de consumibles inicial.
 */
import type { Personaje } from '@/lib/types';
import { ALL_TEST_CODEX } from './codex_test';
import { POCION_CURACION_PEQUENA } from '@/lib/data/items/consumables';

const initialSouls: Personaje['inventario']['equipamiento'] = [
    ...JSON.parse(JSON.stringify(ALL_TEST_CODEX))
];

const initialConsumables: Personaje['inventario']['consumibles'] = [
    { ...JSON.parse(JSON.stringify(POCION_CURACION_PEQUENA)), cantidad: 10 }
];


export const INVENTARIO_PRUEBA_INICIAL: Personaje['inventario'] = {
    consumibles: initialConsumables,
    materiales: [],
    objetosClave: [],
    equipamiento: initialSouls,
    otro: [],
};
