/**
 * @fileOverview Papiro de Almas.
 * Unifica la exportación de todas las almas de prueba para simplificar su uso.
 */
import type { CharacterSoul } from '@/lib/types';
import { NovatoSoul } from './novato_soul';
// Importar otras almas aquí cuando se creen
// import { WARRIOR_SOUL } from './warrior_soul';

export const SOULS_MAP: Record<string, CharacterSoul> = {
    'novato': NovatoSoul,
    // 'guerrero': WARRIOR_SOUL, 
    // etc.
};
