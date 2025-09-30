/**
 * @fileoverview Grimorio de Glacies.Pro (Plus).
 * Contiene la definición de la primera evolución del hechizo de hielo.
 * Ahora con debuff porcentual escalable.
 */

import type { Habilidad } from '@/lib/types';

export const GLACIES_PRO: Habilidad = {
    id: 'skill-mage-ice-2',
    nombre: 'Glacies.Pro',
    descripcion: 'Una versión avanzada de Glacies(). La temperatura desciende bruscamente, infligiendo mayor daño y asegurando la Congelación Profunda. Puede evolucionar a Glacies.Max.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'Mago',
    nivelRequerido: 1,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.1 }],
    efectosSecundarios: [{ tipo: 'Debuff', efectoId: 'congelacionProfunda', probabilidad: 1.0, duracion: 2, valorFijo: '-30%' }],
    evolucionDe: 'skill-mage-ice-1',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-mage-ice-3',
    },
    maestria: {
        costeMejora: [2, 2, 3, 3],
        efectosPorNivel: { 
            valor: [75, 88, 102, 118, 135],
            costeMana: [25, 29, 34, 40, 46],
            valorEfectoSecundario: ['-30%', '-33%', '-36%', '-40%', '-45%'],
        },
    },
};
