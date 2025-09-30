/**
 * @fileoverview Grimorio Forjado: Golpe de Escudo.Pro.
 * Contiene la definición de la evolución de la habilidad de control del Guerrero.
 */

import type { Habilidad } from '@/lib/types';

export const GOLPE_DE_ESCUDO_PRO: Habilidad = {
    id: 'skill-warrior-shield-bash-2',
    nombre: 'Golpe de Escudo.Pro',
    descripcion: 'Un impacto de escudo mejorado que resuena con fuerza.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 13,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.0 }],
    efectosSecundarios: [{ efectoId: 'aturdimiento', probabilidad: 0.2, duracion: 1 }],
    evolucionDe: 'skill-warrior-shield-bash-1',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-shield-bash-3',
    },
    maestria: {
        costeMejora: [2, 3, 3, 4],
        efectosPorNivel: {
            valor: [50, 60, 72, 85, 100],
            costeEnergia: [20, 22, 25, 28, 32],
            valorEfectoSecundario: ['20%', '22%', '24%', '27%', '30%'],
        },
    },
};
