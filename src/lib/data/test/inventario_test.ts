/**
 * @fileOverview Define el inventario inicial para los personajes de prueba.
 */
import type { Personaje } from '@/lib/types';
import { ALL_TEST_CODEX } from './codex_test';

export const INVENTARIO_PRUEBA_INICIAL: Personaje['inventario'] = {
    consumibles: [],
    materiales: [],
    objetosClave: [],
    equipamiento: [
        // La bolsa de pruebas ahora contiene TODOS los códices de prueba.
        ...JSON.parse(JSON.stringify(ALL_TEST_CODEX)),
    ],
    otro: [],
};
