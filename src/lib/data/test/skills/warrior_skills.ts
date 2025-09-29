/**
 * @fileOverview Grimorio de Prueba del Guerrero (Refundado v254.0 - La Senda de la Evolución Pasiva).
 * Se implementa la evolución de Furia Controlada.
 */

import type { Habilidad } from '@/lib/types';
import { ALL_WARRIOR_BASE_SPELLS } from './warrior/base';
import { ALL_WARRIOR_PLUS_SPELLS } from './warrior/plus';
import { ALL_WARRIOR_PLUS_PLUS_SPELLS } from './warrior/plus_plus';
import { FURIA_CONTROLADA, IMPACTO_CONTUNDENTE } from './warrior/passives';
import { FURIA_CONTROLADA_PRO } from './warrior/passives_pro/controlled_fury_pro';
import { FURIA_CONTROLADA_MAX } from './warrior/passives_max/controlled_fury_max';
import { GOLPE_DE_ESCUDO } from './warrior/base/shield_bash';


export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = [
    ...ALL_WARRIOR_BASE_SPELLS,
    ...ALL_WARRIOR_PLUS_SPELLS,
    ...ALL_WARRIOR_PLUS_PLUS_SPELLS,
    FURIA_CONTROLADA,
    FURIA_CONTROLADA_PRO,
    FURIA_CONTROLADA_MAX,
    IMPACTO_CONTUNDENTE,
];

export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [ALL_WARRIOR_BASE_SPELLS.find(s => s.id === 'skill-warrior-power-cleave-1')!],
    2: [FURIA_CONTROLADA],
    4: [GOLPE_DE_ESCUDO, IMPACTO_CONTUNDENTE],
    10: [FURIA_CONTROLADA_PRO], // Se desbloquea automáticamente la evolución
    20: [FURIA_CONTROLADA_MAX], // Se desbloquea automáticamente la evolución
};
