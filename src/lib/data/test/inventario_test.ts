/**
 * @fileOverview Define el inventario inicial para el Maniquí de Pruebas.
 * Despojado de almas por orden del Arquitecto.
 */
import type { Personaje } from '@/lib/types';

// Los Códices han sido purgados para empezar desde cero.
const initialSouls: Personaje['inventario']['equipamiento'] = [];


export const INVENTARIO_PRUEBA_INICIAL: Personaje['inventario'] = {
    consumibles: [],
    materiales: [],
    objetosClave: [],
    equipamiento: initialSouls,
    otro: [],
};
