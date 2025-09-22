/**
 * @fileOverview Grimorio de Prueba del Novato.
 * Contiene las habilidades para la simulación, reflejando el estado de producción.
 */

import type { Habilidad } from '@/lib/types';
import {
    PRIMEROS_PASOS,
    DETERMINACION_DEL_NOVATO,
    CURACION_BASICA,
    FORTALEZA_INTERIOR,
    POTENCIAL_DESATADO,
    SEGUNDO_AIREN,
    GOLPE_DESESTABILIZADOR,
    MENTE_AGUDA,
    PROVOCACION,
    PERSPICACIA_DEL_AVENTURERO,
} from '@/lib/data/skills/novice';

// Re-exportamos las habilidades del archivo de producción para mantener una única fuente de verdad.
export const ALL_NOVICE_SKILLS_TEST: Habilidad[] = [
    PRIMEROS_PASOS,
    DETERMINACION_DEL_NOVATO,
    CURACION_BASICA,
    FORTALEZA_INTERIOR,
    POTENCIAL_DESATADO,
    SEGUNDO_AIREN,
    GOLPE_DESESTABILIZADOR,
    MENTE_AGUDA,
    PROVOCACION,
    PERSPICACIA_DEL_AVENTURERO,
];

export const NOVICE_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [PRIMEROS_PASOS, DETERMINACION_DEL_NOVATO],
    3: [CURACION_BASICA, FORTALEZA_INTERIOR],
    5: [POTENCIAL_DESATADO, SEGUNDO_AIREN],
    7: [GOLPE_DESESTABILIZADOR, MENTE_AGUDA],
    9: [PROVOCACION, PERSPICACIA_DEL_AVENTURERO],
};
