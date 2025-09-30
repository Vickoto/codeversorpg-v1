/**
 * @fileoverview Grimorio de Aura.Pro (Plus).
 * Contiene la definición de la primera evolución del hechizo de viento.
 */

import type { Habilidad } from '@/lib/types';

export const AURA_PRO: Habilidad = {
    id: 'skill-mage-wind-2',
    nombre: 'Aura.Pro',
    descripcion: 'Desata un torbellino de cuchillas de viento que golpea a un objetivo principal y puede rebotar a un segundo. Garantiza la aplicación de Cuchilla de Viento.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'Mago',
    nivelRequerido: 7,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.3 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'cuchillaViento', probabilidad: 1.0, duracion: 3 }],
    evolucionDe: 'skill-mage-wind-1',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-mage-wind-3',
    },
    maestria: {
        costeMejora: [2, 3, 3, 4],
        efectosPorNivel: { 
            valor: [80, 95, 110, 130, 155],
            costeMana: [35, 41, 48, 56, 65],
        },
    },
};
