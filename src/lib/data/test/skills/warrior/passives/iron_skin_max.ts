/**
 * @fileoverview Grimorio Forjado: Piel de Hierro.Max.
 * Define la evolución final de la pasiva de Defensa Física del Guerrero.
 */
import type { Habilidad } from '@/lib/types';
import { BONO_DEFENSA_FISICA_PASIVA_MAX } from '@/lib/data/skills/shared/passives';

export const PIEL_DE_HIERRO_MAX: Habilidad = {
    id: 'skill-warrior-iron-skin-max',
    nombre: 'Piel de Hierro.Max',
    descripcion: 'Tu piel es como el acero de un dios antiguo, otorgando un bono masivo a tu Defensa Física.',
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
