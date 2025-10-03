/**
 * @fileoverview Grimorio de Talentos del Guerrero (Pasivos).
 * v7.0: Se refunde la habilidad para usar la propiedad 'bono', que el motor sí
 * entiende, en lugar de la propiedad 'stats' que estaba causando la corrupción.
 */

import type { Habilidad } from '@/lib/types';
import { BONO_FUERZA_PASIVA, BONO_FUERZA_PASIVA_PRO, BONO_FUERZA_PASIVA_MAX } from '@/lib/data/skills/shared/passives';

export const FURIA_CONTROLADA: Habilidad = {
    id: 'skill-warrior-passive-fury-1',
    nombre: 'Furia Controlada()',
    descripcion: 'Un talento pasivo que canaliza tu ira interior, aumentando permanentemente tu atributo de Fuerza. Evoluciona con la maestría.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 2,
    bono: BONO_FUERZA_PASIVA,
    evoluciones: {
        nivelMaestriaRequerido: 10,
        siguienteHabilidadId: 'skill-warrior-passive-fury-2',
    },
    maestria: {
        costeMejora: [1, 1, 1, 1, 2, 2, 2, 2, 3], // 9 mejoras para llegar a nivel 10
        efectosPorNivel: { valor: BONO_FUERZA_PASIVA.valorPorNivel },
    },
};

export const FURIA_CONTROLADA_PRO: Habilidad = {
    id: 'skill-warrior-passive-fury-2',
    nombre: 'Furia Controlada.Pro',
    descripcion: 'Tu control sobre la furia se refina, aumentando tu Fuerza considerablemente.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 12,
    bono: BONO_FUERZA_PASIVA_PRO,
    evolucionDe: 'skill-warrior-passive-fury-1',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-passive-fury-3',
    },
    maestria: {
        costeMejora: [3, 3, 4, 4],
        efectosPorNivel: { valor: BONO_FUERZA_PASIVA_PRO.valorPorNivel },
    },
};

export const FURIA_CONTROLADA_MAX: Habilidad = {
    id: 'skill-warrior-passive-fury-3',
    nombre: 'Furia Controlada.Max',
    descripcion: 'Tu furia es una tormenta perfecta que te convierte en una fuerza de la naturaleza. Tu Fuerza aumenta a niveles legendarios.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 22,
    bono: BONO_FUERZA_PASIVA_MAX,
    evolucionDe: 'skill-warrior-passive-fury-2',
    maestria: {
        costeMejora: [5, 6, 7, 8],
        efectosPorNivel: { valor: BONO_FUERZA_PASIVA_MAX.valorPorNivel },
    },
};
