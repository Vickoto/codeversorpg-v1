/**
 * @fileoverview Grimorio de Ignis.Pro (Plus).
 * Contiene la definición de la primera evolución del hechizo de fuego.
 */

import type { Habilidad } from '@/lib/types';

export const IGNIS_PRO: Habilidad = {
    id: 'skill-mage-fire-2',
    nombre: 'Ignis.Pro',
    descripcion: 'Una versión más potente de Ignis(). El fuego arde con más intensidad. Puede evolucionar a Ignis.Max.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'Mago',
    nivelRequerido: 1, // Se desbloquea por evolución, no por nivel
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.3 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'quemadura', probabilidad: 0.4, duracion: 3 }],
    evolucionDe: 'skill-mage-fire-1',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-mage-fire-3',
    },
    maestria: {
        costeMejora: [2, 2, 3, 3],
        efectosPorNivel: { 
            valor: [85, 95, 105, 120, 140],
            costeMana: [22, 26, 30, 35, 40],
        },
    },
};
