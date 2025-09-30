/**
 * @fileoverview Grimorio Forjado: Piel de Hierro.Pro.
 * Define la evolución de la pasiva de Defensa Física del Guerrero.
 */
import type { Habilidad } from '@/lib/types';
import { BONO_DEFENSA_FISICA_PASIVA_PRO } from '@/lib/data/skills/shared/passives';

export const PIEL_DE_HIERRO_PRO: Habilidad = {
    id: 'skill-warrior-iron-skin-pro',
    nombre: 'Piel de Hierro.Pro',
    descripcion: 'Tu piel se asemeja a la de un dragón, aumentando tu Defensa Física a nuevos niveles.',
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
