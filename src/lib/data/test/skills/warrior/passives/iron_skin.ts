/**
 * @fileoverview Grimorio Forjado: Piel de Hierro.
 * Define la habilidad pasiva de defensa del Guerrero.
 * v4.0: Se expande la maestría a 10 niveles y se añade evolución a .Pro.
 */
import type { Habilidad } from '@/lib/types';
import { BONO_DEFENSA_FISICA_PASIVA, BONO_DEFENSA_FISICA_PASIVA_PRO, BONO_DEFENSA_FISICA_PASIVA_MAX } from '@/lib/data/skills/shared/passives';

export const PIEL_DE_HIERRO: Habilidad = {
    id: 'skill-warrior-iron-skin',
    nombre: 'Piel de Hierro()',
    descripcion: 'Tu piel se endurece como el acero, aumentando permanentemente tu Defensa Física.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 6,
    bono: BONO_DEFENSA_FISICA_PASIVA,
    evoluciones: {
        nivelMaestriaRequerido: 10,
        siguienteHabilidadId: 'skill-warrior-iron-skin-pro',
    },
    maestria: {
        costeMejora: [1, 2, 2, 3, 3, 4, 4, 5, 5],
        efectosPorNivel: { valor: BONO_DEFENSA_FISICA_PASIVA.valorPorNivel },
    },
};


export const PIEL_DE_HIERRO_PRO: Habilidad = {
    id: 'skill-warrior-iron-skin-pro',
    nombre: 'Piel de Hierro.Pro',
    descripcion: 'Tu piel adquiere la resistencia del acero forjado en estrellas, aumentando considerablemente tu Defensa Física.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 16,
    bono: BONO_DEFENSA_FISICA_PASIVA_PRO,
    evolucionDe: 'skill-warrior-iron-skin',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-iron-skin-max',
    },
    maestria: {
        costeMejora: [3, 4, 4, 5],
        efectosPorNivel: { valor: BONO_DEFENSA_FISICA_PASIVA_PRO.valorPorNivel },
    },
};

export const PIEL_DE_HIERRO_MAX: Habilidad = {
    id: 'skill-warrior-iron-skin-max',
    nombre: 'Piel de Hierro.Max',
    descripcion: 'Tu piel es una fortaleza viviente, casi impenetrable para los ataques físicos.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 26,
    bono: BONO_DEFENSA_FISICA_PASIVA_MAX,
    evolucionDe: 'skill-warrior-iron-skin-pro',
    maestria: {
        costeMejora: [5, 6, 7, 8],
        efectosPorNivel: { valor: BONO_DEFENSA_FISICA_PASIVA_MAX.valorPorNivel },
    },
};
