/**
 * @fileOverview Define el inventario inicial para el Maniquí de Pruebas.
 */
import type { Personaje } from '@/lib/types';
import { CODEX_NOVATO_PRUEBA } from './codex_test';

// En el futuro, podríamos añadir aquí las otras almas (Guerrero, Mago)
// para que el maniquí pueda cambiar entre ellas.
const initialSouls = [
    JSON.parse(JSON.stringify(CODEX_NOVATO_PRUEBA)),
];


export const INVENTARIO_PRUEBA_INICIAL: Personaje['inventario'] = {
    consumibles: [],
    materiales: [],
    objetosClave: [],
    // El inventario de equipamiento ahora solo contiene las "almas" (Códices).
    equipamiento: initialSouls,
    otro: [],
};
