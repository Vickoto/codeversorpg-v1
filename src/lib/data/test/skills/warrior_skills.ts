/**
 * @fileOverview Grimorio de Prueba del Guerrero (Refundado v253.0 - Linaje Completo).
 * Ahora ensambla el linaje completo de Corte Poderoso y las pasivas.
 */

import type { Habilidad } from '@/lib/types';
import { ALL_WARRIOR_BASE_SPELLS } from './warrior/base';
import { ALL_WARRIOR_PLUS_SPELLS } from './warrior/plus';
import { ALL_WARRIOR_PLUS_PLUS_SPELLS } from './warrior/plus_plus';
import { FURIA_CONTROLADA } from './warrior/passives';
import { GOLPE_DE_ESCUDO, IMPACTO_CONTUNDENTE } from '@/lib/data/skills/warrior';


export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = [
    ...ALL_WARRIOR_BASE_SPELLS,
    ...ALL_WARRIOR_PLUS_SPELLS,
    ...ALL_WARRIOR_PLUS_PLUS_SPELLS,
    FURIA_CONTROLADA,
    GOLPE_DE_ESCUDO,
    IMPACTO_CONTUNDENTE,
];

export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [ALL_WARRIOR_BASE_SPELLS.find(s => s.id === 'skill-warrior-power-cleave-1')!],
    2: [FURIA_CONTROLADA],
    3: [GOLPE_DE_ESCUDO],
    4: [IMPACTO_CONTUNDENTE],
};
