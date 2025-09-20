/**
 * @fileOverview Define el inventario inicial para el Maniquí de Pruebas.
 */
import type { Personaje } from '@/lib/types';
import { CODEX_NOVATO_PRUEBA, CODEX_GUERRERO_PRUEBA, CODEX_MAGO_PRUEBA } from './codex_test';

const initialSouls = [
    JSON.parse(JSON.stringify(CODEX_NOVATO_PRUEBA)),
    JSON.parse(JSON.stringify(CODEX_GUERRERO_PRUEBA)),
    JSON.parse(JSON.stringify(CODEX_MAGO_PRUEBA)),
];


export const INVENTARIO_PRUEBA_INICIAL: Personaje['inventario'] = {
    consumibles: [],
    materiales: [],
    objetosClave: [],
    equipamiento: initialSouls,
    otro: [],
};
