/**
 * @fileOverview Grimorio de Prueba del Guerrero (Refundado v273.0 - Restauración del Nivel 9).
 * Se añade la habilidad "Segundo Aliento" al nivel 9 para completar la progresión.
 */

import type { Habilidad } from '@/lib/types';
import { ALL_WARRIOR_BASE_SPELLS } from './warrior/base';
import { ALL_WARRIOR_PLUS_SPELLS } from './warrior/plus';
import { ALL_WARRIOR_PLUS_PLUS_SPELLS } from './warrior/plus_plus';
import { FURIA_CONTROLADA, IMPACTO_CONTUNDENTE } from './warrior/passives';
import { FURIA_CONTROLADA_PRO } from './warrior/passives_pro/controlled_fury_pro';
import { FURIA_CONTROLADA_MAX } from './warrior/passives_max/controlled_fury_max';
import { GRITO_DESAFIANTE, GRITO_DESAFIANTE_PRO, GRITO_DESAFIANTE_MAX } from './warrior/activas/challenging_shout';
import { PIEL_DE_HIERRO, PIEL_DE_HIERRO_PRO, PIEL_DE_HIERRO_MAX } from './warrior/passives/iron_skin';
import { VIGOR_INAGOTABLE } from './warrior/passives/tireless_vigor';
import { VOLUNTAD_COLOSO, VOLUNTAD_COLOSO_PRO, VOLUNTAD_COLOSO_MAX } from './warrior/passives/colossus_will';
import { SEGUNDO_ALIENTO, SEGUNDO_ALIENTO_PRO, SEGUNDO_ALIENTO_MAX } from '@/lib/data/merchant/skills/warrior/activas/second_wind';


// --- Habilidades de Nivel de Job 5 ---
export const BARRIDO_CICLONICO: Habilidad = {
    id: 'skill-warrior-cyclone-sweep-1',
    nombre: 'Barrido Ciclónico()',
    descripcion: 'Un ataque giratorio que consume energía para golpear a todos los enemigos adyacentes. Evoluciona con la maestría.',
    tipo: 'Daño Físico',
    objetivo: 'Todos los Enemigos',
    clase: 'Guerrero',
    nivelRequerido: 5,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.7 }],
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-cyclone-sweep-2',
    },
    maestria: {
        costeMejora: [],
        efectosPorNivel: { 
            valor: [30, 40, 50, 60, 75],
            costeEnergia: [18, 20, 22, 24, 27],
        },
    },
};

export const BARRIDO_CICLONICO_PRO: Habilidad = {
    id: 'skill-warrior-cyclone-sweep-2',
    nombre: 'Barrido Ciclónico.Pro',
    descripcion: 'El radio y la fuerza de tu ataque aumentan, convirtiéndote en un vórtice de acero. Puede evolucionar a .Max.',
    tipo: 'Daño Físico',
    objetivo: 'Todos los Enemigos',
    clase: 'Guerrero',
    nivelRequerido: 5,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.9 }],
    evolucionDe: 'skill-warrior-cyclone-sweep-1',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-cyclone-sweep-3',
    },
    maestria: {
        costeMejora: [],
        efectosPorNivel: { 
            valor: [85, 95, 110, 125, 145],
            costeEnergia: [28, 31, 34, 38, 42],
        },
    },
};

export const BARRIDO_CICLONICO_MAX: Habilidad = {
    id: 'skill-warrior-cyclone-sweep-3',
    nombre: 'Barrido Ciclónico.Max',
    descripcion: 'La manifestación definitiva de la técnica. Creas una tempestad de filos a tu alrededor, devastadora e imparable.',
    tipo: 'Daño Físico',
    objetivo: 'Todos los Enemigos',
    clase: 'Guerrero',
    nivelRequerido: 5,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.2 }],
    evolucionDe: 'skill-warrior-cyclone-sweep-2',
    maestria: {
        costeMejora: [],
        efectosPorNivel: { 
            valor: [160, 180, 205, 230, 260],
            costeEnergia: [45, 50, 55, 61, 68],
        },
    },
};

export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = [
    ...ALL_WARRIOR_BASE_SPELLS,
    ...ALL_WARRIOR_PLUS_SPELLS,
    ...ALL_WARRIOR_PLUS_PLUS_SPELLS,
    FURIA_CONTROLADA,
    FURIA_CONTROLADA_PRO,
    FURIA_CONTROLADA_MAX,
    IMPACTO_CONTUNDENTE,
    VIGOR_INAGOTABLE,
    BARRIDO_CICLONICO,
    BARRIDO_CICLONICO_PRO,
    BARRIDO_CICLONICO_MAX,
    GRITO_DESAFIANTE,
    GRITO_DESAFIANTE_PRO,
    GRITO_DESAFIANTE_MAX,
    PIEL_DE_HIERRO,
    PIEL_DE_HIERRO_PRO,
    PIEL_DE_HIERRO_MAX,
    VOLUNTAD_COLOSO,
    VOLUNTAD_COLOSO_PRO,
    VOLUNTAD_COLOSO_MAX,
    SEGUNDO_ALIENTO,
    SEGUNDO_ALIENTO_PRO,
    SEGUNDO_ALIENTO_MAX,
];

export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [ALL_WARRIOR_BASE_SPELLS.find(s => s.id === 'skill-warrior-power-cleave-1')!],
    2: [FURIA_CONTROLADA],
    3: [ALL_WARRIOR_BASE_SPELLS.find(s => s.id === 'skill-warrior-shield-bash')!],
    4: [IMPACTO_CONTUNDENTE, VOLUNTAD_COLOSO],
    5: [BARRIDO_CICLONICO],
    6: [VIGOR_INAGOTABLE],
    7: [GRITO_DESAFIANTE],
    8: [PIEL_DE_HIERRO],
    9: [SEGUNDO_ALIENTO],
    10: [FURIA_CONTROLADA_PRO], 
    12: [VOLUNTAD_COLOSO_PRO],
    20: [FURIA_CONTROLADA_MAX], 
    22: [VOLUNTAD_COLOSO_MAX],
};
