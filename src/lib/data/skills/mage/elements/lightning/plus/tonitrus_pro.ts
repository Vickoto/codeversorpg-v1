/**
 * @fileoverview Grimorio de Tonitrus.Pro (Plus).
 * Contiene la definición de la primera evolución del hechizo de rayo.
 */

import type { Habilidad } from '@/lib/types';

export const TONITRUS_PRO: Habilidad = {
    id: 'skill-mage-lightning-2',
    nombre: 'Tonitrus.Pro',
    descripcion: 'Invoca un relámpago bifurcado que inflige mayor daño y tiene una probabilidad aumentada de aturdir. Puede evolucionar a Tonitrus.Max.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'Mago',
    nivelRequerido: 5,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.2 }],
    efectosSecundarios: [{ tipo: 'Debuff', efectoId: 'aturdimiento', probabilidad: 0.30, duracion: 1 }],
    evolucionDe: 'skill-mage-lightning-1',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-mage-lightning-3',
    },
    maestria: {
        costeMejora: [2, 2, 3, 4],
        efectosPorNivel: { 
            valor: [90, 105, 120, 140, 165],
            costeMana: [28, 33, 38, 44, 50],
            valorEfectoSecundario: ['30%', '33%', '37%', '41%', '45%'],
        },
    },
};
