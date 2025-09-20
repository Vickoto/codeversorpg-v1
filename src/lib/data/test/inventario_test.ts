/**
 * @fileOverview Define el inventario inicial para el Maniquí de Pruebas.
 * Contiene todas las almas de prueba para permitir el cambio de clase.
 */
import type { Personaje } from '@/lib/types';
import { ALL_TEST_CODEX } from './codex_test';

const initialSouls: Personaje['inventario']['equipamiento'] = [
    ...JSON.parse(JSON.stringify(ALL_TEST_CODEX))
];


export const INVENTARIO_PRUEBA_INICIAL: Personaje['inventario'] = {
    consumibles: [],
    materiales: [],
    objetosClave: [],
    equipamiento: initialSouls,
    otro: [],
};
