/**
 * @fileOverview Lógica para la zona: Campos de Depuración.
 */

import type { Zone } from '@/lib/types';
import { MINOR_BUG } from '@/lib/data/monsters/prologue/minor_bug';
import { SYNTAX_SLIME_KING } from '@/lib/data/monsters/prologue/syntax_slime_king';

export const ZONE_DEBUGGING_FIELDS: Zone = {
    id: 'zone-debugging-fields',
    nombre: 'Campos de Depuración',
    descripcion: 'Una zona de pruebas que ha sido corrompida por errores menores. Un buen lugar para que los nuevos aventureros prueben sus habilidades.',
    stepsRequired: 7,
    battleBackgroundUrl: '/sprites/background/training_arena_sim.jpg',
    monsters: [MINOR_BUG],
    boss: SYNTAX_SLIME_KING,
};
