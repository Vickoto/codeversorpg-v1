/**
 * @fileOverview Define el inventario inicial para los personajes de prueba.
 */
import type { Personaje } from '@/lib/types';
import { CODEX_NOVATO_PRUEBA, CODEX_GUERRERO_PRUEBA } from './codex_test';

export const INVENTARIO_PRUEBA_INICIAL: Personaje['inventario'] = {
    consumibles: [],
    materiales: [],
    objetosClave: [],
    equipamiento: [
        // La bolsa de pruebas solo contendrá los códices para empezar.
        JSON.parse(JSON.stringify(CODEX_GUERRERO_PRUEBA)),
    ],
    otro: [],
};
