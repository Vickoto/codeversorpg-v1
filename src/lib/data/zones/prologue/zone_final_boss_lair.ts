/**
 * @fileOverview Lógica para la zona: Guarida del Jefe Final del Prólogo.
 */

import type { Zone } from '@/lib/types';
import { PROLOGUE_CHAPTER_BOSS } from '@/lib/data/monsters/prologue/chapter_boss';

export const ZONE_FINAL_BOSS_LAIR: Zone = {
    id: 'zone-final-boss-lair',
    nombre: 'El Núcleo del Compilador',
    descripcion: 'El corazón del error del Prólogo. Una tormenta de código corrupto emana de esta cámara.',
    stepsRequired: 1, // Se entra directamente al combate.
    monsters: [],
    boss: PROLOGUE_CHAPTER_BOSS,
};
