/**
 * @fileOverview Lógica para la zona: Bosque Retorcido.
 */

import type { Zone } from '@/lib/types';
import { FOREST_WOLF, FOREST_WOLF_ALPHA } from '@/lib/data/monsters/prologue/forest_wolf';

export const ZONE_TWISTED_FOREST: Zone = {
    id: 'zone-twisted-forest',
    nombre: 'Bosque Retorcido',
    descripcion: 'Un bosque oscuro y denso, hogar de bestias astutas. El sonido de aullidos resuena entre los árboles.',
    stepsRequired: 10,
    monsters: [FOREST_WOLF],
    boss: FOREST_WOLF_ALPHA,
};
