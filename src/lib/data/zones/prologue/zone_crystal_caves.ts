/**
 * @fileOverview Lógica para la zona: Cuevas de Cristal.
 */

import type { Zone } from '@/lib/types';
import { CAVE_BAT, CAVE_BAT_MATRIARCH } from '@/lib/data/monsters/prologue/cave_bat';

export const ZONE_CRYSTAL_CAVES: Zone = {
    id: 'zone-crystal-caves',
    nombre: 'Cuevas de Cristal',
    descripcion: 'Una red de cavernas iluminadas por cristales resonantes. El eco de alas veloces llena el aire.',
    stepsRequired: 8,
    monsters: [CAVE_BAT],
    boss: CAVE_BAT_MATRIARCH,
};
