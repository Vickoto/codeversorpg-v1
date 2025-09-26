/**
 * @fileoverview Grimorio de Piro+ (Plus).
 * Contiene la definición de la primera evolución del hechizo de fuego.
 */

import type { Habilidad } from '@/lib/types';

export const PIRO_PLUS: Habilidad = {
    id: 'skill-mage-fire-2',
    nombre: 'Piro+',
    descripcion: 'Una versión más potente de Piro. El fuego arde con más intensidad. Puede evolucionar a Piro++.',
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
        costeMejora: [],
        efectosPorNivel: { 
            valor: [85, 95, 105, 120, 140],
            costeMana: [22, 26, 30, 35, 40],
        },
    },
};
