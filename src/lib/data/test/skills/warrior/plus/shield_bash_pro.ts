/**
 * @fileoverview Grimorio de Golpe de Escudo.Pro (Plus).
 * Contiene la definición de la primera evolución del ataque con escudo del Guerrero.
 */

import type { Habilidad } from '@/lib/types';

export const GOLPE_DE_ESCUDO_PRO: Habilidad = {
    id: 'skill-warrior-shield-bash-2',
    nombre: 'Golpe de Escudo.Pro',
    descripcion: 'Un impacto de escudo mejorado que resuena con fuerza. Tiene una probabilidad base de aturdir al enemigo.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 3, 
    escalaCon: [{ atributo: 'fuerza', modificador: 1.0 }],
    efectosSecundarios: [{ tipo: 'Debuff', efectoId: 'aturdimiento', probabilidad: 0.20, duracion: 1, valorFijo: '20%' }],
    evolucionDe: 'skill-warrior-shield-bash',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-shield-bash-3',
    },
    maestria: {
        costeMejora: [2, 2, 3, 3],
        efectosPorNivel: { 
            valor: [50, 60, 72, 85, 100],
            costeEnergia: [20, 22, 25, 28, 32],
            valorEfectoSecundario: ['20%', '22%', '24%', '27%', '30%'],
        },
    },
};
