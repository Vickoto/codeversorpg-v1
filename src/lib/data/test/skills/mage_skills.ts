/**
 * @fileOverview Grimorio de Prueba del Mago.
 */

import type { Habilidad } from '@/lib/types';
import {
    BOLA_DE_FUEGO, MENTE_ARCANISTA,
    RAYO_DE_ESCARCHA, AFINIDAD_ELEMENTAL,
    LLUVIA_DE_METEOROS, ESCUDO_DE_MANA
} from '@/lib/data/skills/mage';

export const ALL_MAGE_SKILLS_TEST: Habilidad[] = [
    BOLA_DE_FUEGO, MENTE_ARCANISTA,
    RAYO_DE_ESCARCHA, AFINIDAD_ELEMENTAL,
    LLUVIA_DE_METEOROS, ESCUDO_DE_MANA
];

export const MAGE_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [BOLA_DE_FUEGO, MENTE_ARCANISTA],
    5: [RAYO_DE_ESCARCHA, AFINIDAD_ELEMENTAL],
    10: [LLUVIA_DE_METEOROS, ESCUDO_DE_MANA],
};
