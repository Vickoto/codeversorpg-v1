/**
 * @fileOverview Lógica para la zona: Cima de los Errores.
 */

import type { Zone } from '@/lib/types';
import { MOUNTAIN_GOLEM, MOUNTAIN_GOLEM_GUARDIAN } from '@/lib/data/monsters/prologue/mountain_golem';

export const ZONE_SUMMIT_OF_ERRORS: Zone = {
    id: 'zone-summit-of-errors',
    nombre: 'Cima de los Errores',
    descripcion: 'Una montaña escarpada donde el código se ha solidificado en roca. Poderosos elementales guardan sus picos.',
    stepsRequired: 12,
    monsters: [MOUNTAIN_GOLEM],
    boss: MOUNTAIN_GOLEM_GUARDIAN,
};
