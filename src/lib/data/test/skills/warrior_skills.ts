/**
 * @fileOverview Grimorio de Prueba del Guerrero (Restaurado).
 * Se revierte a una versión estable para eliminar un bug de importación persistente.
 */

import type { Habilidad } from '@/lib/types';
import { CORTE_PODEROSO, FURIA_CONTROLADA } from '@/lib/data/skills/warrior';
import { GOLPE_DE_ESCUDO, VOLUNTAD_DE_ACERO } from '@/lib/data/skills/warrior';
import { BARRIDO_CICLONICO, PIEL_DE_HIERRO } from '@/lib/data/skills/warrior';
import { SEGUNDO_ALIENTO, VIGOR_INAGOTABLE } from '@/lib/data/skills/warrior';
import { BARRIDO_CICLONICO_ULTIMATE, INQUEBRANTABLE } from '@/lib/data/skills/warrior';
import { ULTIMA_DEFENSA, HOJA_DEL_BERSERKER } from '@/lib/data/skills/warrior';


export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = [
    CORTE_PODEROSO, FURIA_CONTROLADA,
    GOLPE_DE_ESCUDO, VOLUNTAD_DE_ACERO,
    BARRIDO_CICLONICO, PIEL_DE_HIERRO,
    SEGUNDO_ALIENTO, VIGOR_INAGOTABLE,
    BARRIDO_CICLONICO_ULTIMATE, INQUEBRANTABLE,
    ULTIMA_DEFENSA, HOJA_DEL_BERSERKER
];

export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [CORTE_PODEROSO, FURIA_CONTROLADA],
    3: [GOLPE_DE_ESCUDO, VOLUNTAD_DE_ACERO],
    5: [BARRIDO_CICLONICO, PIEL_DE_HIERRO],
    7: [SEGUNDO_ALIENTO, VIGOR_INAGOTABLE],
    10: [BARRIDO_CICLONICO_ULTIMATE, INQUEBRANTABLE],
    20: [ULTIMA_DEFENSA, HOJA_DEL_BERSERKER],
};
