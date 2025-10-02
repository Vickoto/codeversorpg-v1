/**
 * @fileoverview Grimorio Forjado: Voluntad del Coloso.
 * Define la habilidad pasiva que ahora otorga un Escudo de Batalla al Guerrero.
 * v5.0: Se cambia la regeneración por un bono de escudo de 10 niveles.
 */
import type { Habilidad } from '@/lib/types';
import { BONO_ESCUDO_PASIVO_GUERRERO } from '@/lib/data/skills/shared/passives';

export const VOLUNTAD_COLOSO: Habilidad = {
    id: 'skill-warrior-colossus-will',
    nombre: 'Voluntad del Coloso()',
    descripcion: 'Tu voluntad inquebrantable se manifiesta como un escudo de batalla que absorbe daño. El escudo se regenera fuera de combate.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 9,
    bono: BONO_ESCUDO_PASIVO_GUERRERO,
    evoluciones: {
        nivelMaestriaRequerido: 10,
        siguienteHabilidadId: 'skill-warrior-colossus-will-pro',
    },
    maestria: {
        costeMejora: [2, 2, 3, 3, 3, 4, 4, 4, 5],
        efectosPorNivel: { valor: BONO_ESCUDO_PASIVO_GUERRERO.valorPorNivel },
    },
};

// Placeholders for evolutions
export const VOLUNTAD_COLOSO_PRO: Habilidad = { 
    id: 'skill-warrior-colossus-will-pro', 
    nombre: 'Voluntad del Coloso.Pro', 
    descripcion: 'Tu voluntad es legendaria, manifestando un escudo aún más resistente.', 
    tipo: 'Pasiva', 
    objetivo: 'Propio', 
    clase: 'Guerrero', 
    nivelRequerido: 19,
    evolucionDe: 'skill-warrior-colossus-will',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-colossus-will-max',
    },
    // bono: BONO_ESCUDO_PASIVO_GUERRERO_PRO, // Placeholder
    maestria: {
        costeMejora: [3, 4, 4, 5],
        efectosPorNivel: { valor: [] },
    }
};
export const VOLUNTAD_COLOSO_MAX: Habilidad = { 
    id: 'skill-warrior-colossus-will-max', 
    nombre: 'Voluntad del Coloso.Max', 
    descripcion: 'Tu voluntad es la de un titán. Tu escudo es casi inquebrantable.', 
    tipo: 'Pasiva', 
    objetivo: 'Propio', 
    clase: 'Guerrero', 
    nivelRequerido: 29,
    evolucionDe: 'skill-warrior-colossus-will-pro',
    // bono: BONO_ESCUDO_PASIVO_GUERRERO_MAX, // Placeholder
    maestria: {
        costeMejora: [5, 6, 7, 8],
        efectosPorNivel: { valor: [] },
    }
};
