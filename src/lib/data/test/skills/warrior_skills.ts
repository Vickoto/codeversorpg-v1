/**
 * @fileOverview Grimorio de Prueba del Guerrero (v314.0 - El Poder Manifiesto).
 * Se añade la propiedad `bono` a la habilidad `Inquebrantable`.
 */

import type { Habilidad } from '@/lib/types';
import { ALL_WARRIOR_BASE_SPELLS } from './warrior/base';
import { FURIA_CONTROLADA, IMPACTO_CONTUNDENTE } from './warrior/passivas';
import { PIEL_DE_HIERRO } from './warrior/pasivas/iron_skin';
import { VOLUNTAD_COLOSO } from './warrior/pasivas/colossus_will';
import { VIGOR_INAGOTABLE } from './warrior/passives/tireless_vigor';

const BARRIDO_CICLONICO_ULTIMATE: Habilidad = {
    id: 'skill-warrior-cyclone-sweep-ultimate',
    nombre: 'Barrido Ciclónico (Ultimate)',
    descripcion: 'Un devastador ataque giratorio que golpea a todos los enemigos.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Enemigos',
    clase: 'Guerrero',
    nivelRequerido: 10,
    reutilizacionEnTurnos: 5,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.2 }],
    maestria: {
        costeMejora: [3, 4, 5, 6, 7],
        efectosPorNivel: { valor: [80, 100, 125, 150, 180] },
    },
};

const INQUEBRANTABLE: Habilidad = {
    id: 'skill-warrior-unbreakable',
    nombre: 'Inquebrantable',
    descripcion: 'Reduce pasivamente todo el daño físico recibido.',
    tipo: 'Pasiva',
    esUltimate: true,
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 10,
    bono: {
        tipo: 'reduccionDañoFisicoPorcentual',
        valorPorNivel: [3, 4, 5, 6, 7, 8, 9, 10, 12, 15],
    },
    maestria: {
        costeMejora: [2, 3, 4, 4, 5, 5, 6, 7, 8],
        efectosPorNivel: { valor: ['3%', '4%', '5%', '6%', '7%', '8%', '9%', '10%', '12%', '15%'] },
    },
};


export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = [
    ...ALL_WARRIOR_BASE_SPELLS,
    FURIA_CONTROLADA,
    IMPACTO_CONTUNDENTE,
    PIEL_DE_HIERRO,
    VIGOR_INAGOTABLE,
    VOLUNTAD_COLOSO,
    BARRIDO_CICLONICO_ULTIMATE,
    INQUEBRANTABLE,
];

export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [ALL_WARRIOR_BASE_SPELLS.find(s => s.id === 'skill-warrior-power-cleave-1')!],
    2: [FURIA_CONTROLADA],
    3: [ALL_WARRIOR_BASE_SPELLS.find(s => s.id === 'skill-warrior-shield-bash-1')!],
    4: [IMPACTO_CONTUNDENTE],
    5: [ALL_WARRIOR_BASE_SPELLS.find(s => s.id === 'skill-warrior-cyclone-sweep-1')!],
    6: [PIEL_DE_HIERRO],
    7: [ALL_WARRIOR_BASE_SPELLS.find(s => s.id === 'skill-warrior-second-wind')!],
    8: [VIGOR_INAGOTABLE],
    9: [VOLUNTAD_COLOSO],
    10: [BARRIDO_CICLONICO_ULTIMATE, INQUEBRANTABLE], 
    20: [],
    30: [],
};
