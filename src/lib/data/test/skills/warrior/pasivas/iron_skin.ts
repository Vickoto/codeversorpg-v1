/**
 * @fileoverview Grimorio Forjado: Piel de Hierro.
 * Define la habilidad pasiva de defensa del Guerrero.
 * v3.0: Se reafirma como una habilidad no-ultimate que otorga un bono base
 * a la Defensa Física, para no entrar en conflicto con 'Inquebrantable'.
 */
import type { Habilidad } from '@/lib/types';
import { BONO_DEFENSA_FISICA_PASIVA } from '@/lib/data/skills/shared/passives';

export const PIEL_DE_HIERRO: Habilidad = {
    id: 'skill-warrior-iron-skin',
    nombre: 'Piel de Hierro',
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

// Placeholders for evolutions
export const PIEL_DE_HIERRO_PRO: Habilidad = { id: 'skill-warrior-iron-skin-pro', nombre: 'Piel de Hierro.Pro', descripcion: 'Placeholder', tipo: 'Pasiva', objetivo: 'Propio', clase: 'Guerrero', nivelRequerido: 16 };
export const PIEL_DE_HIERRO_MAX: Habilidad = { id: 'skill-warrior-iron-skin-max', nombre: 'Piel de Hierro.Max', descripcion: 'Placeholder', tipo: 'Pasiva', objetivo: 'Propio', clase: 'Guerrero', nivelRequerido: 26 };
