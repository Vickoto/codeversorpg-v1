/**
 * @fileoverview Grimorio Forjado: Linaje de Golpe de Escudo.
 * Contiene todas las evoluciones de la habilidad de control del Guerrero.
 */

import type { Habilidad } from '@/lib/types';

export const GOLPE_DE_ESCUDO_BASE: Habilidad = {
    id: 'skill-warrior-shield-bash-1',
    nombre: 'Golpe de Escudo()',
    descripcion: 'Un golpe contundente con el escudo que puede aturdir al enemigo.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 3,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.8 }],
    efectosSecundarios: [{ efectoId: 'aturdimiento', probabilidad: 0.15, duracion: 1 }],
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-shield-bash-2',
    },
    maestria: {
        costeMejora: [1, 2, 2, 3],
        efectosPorNivel: {
            valor: [25, 30, 35, 40, 45],
            costeEnergia: [15, 17, 19, 21, 23],
            valorEfectoSecundario: ['15%', '17%', '19%', '21%', '24%'],
        },
    },
};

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

export const GOLPE_DE_ESCUDO_MAX: Habilidad = {
    id: 'skill-warrior-shield-bash-3',
    nombre: 'Golpe de Escudo.Max',
    descripcion: 'Un impacto cataclísmico que hace temblar la tierra y casi garantiza el aturdimiento del enemigo.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 23,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.3 }],
    efectosSecundarios: [{ efectoId: 'aturdimiento', probabilidad: 0.35, duracion: 1 }],
    evolucionDe: 'skill-warrior-shield-bash-2',
    maestria: {
        costeMejora: [4, 5, 5, 6],
        efectosPorNivel: {
            valor: [110, 125, 145, 170, 200],
            costeEnergia: [30, 33, 37, 42, 48],
            valorEfectoSecundario: ['35%', '38%', '42%', '46%', '50%'],
        },
    },
};
