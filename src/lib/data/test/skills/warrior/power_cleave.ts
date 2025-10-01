/**
 * @fileoverview Grimorio Forjado: Linaje de Corte Poderoso.
 * Contiene todas las evoluciones de la habilidad fundamental de daño del Guerrero.
 */

import type { Habilidad } from '@/lib/types';

export const CORTE_PODEROSO_BASE: Habilidad = {
    id: 'skill-warrior-power-cleave-1',
    nombre: 'Corte Poderoso()',
    descripcion: 'Un ataque brutal que consume mucha energía pero inflige daño masivo a un solo objetivo.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 1,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.5 }],
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-power-cleave-2',
    },
    maestria: {
        costeMejora: [1, 2, 2, 3],
        efectosPorNivel: {
            valor: [40, 50, 65, 80, 100],
            costeEnergia: [20, 22, 24, 27, 30],
        },
    },
};

export const CORTE_PODEROSO_PRO: Habilidad = {
    id: 'skill-warrior-power-cleave-2',
    nombre: 'Corte Poderoso.Pro',
    descripcion: 'El Corte Poderoso, refinado. El impacto es tan fuerte que puede romper armaduras.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 11,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.8 }],
    efectosSecundarios: [{ efectoId: 'reduccionDefensa', probabilidad: 0.3, duracion: 2, valorFijo: '-15%' }],
    evolucionDe: 'skill-warrior-power-cleave-1',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-power-cleave-3',
    },
    maestria: {
        costeMejora: [2, 3, 4, 5],
        efectosPorNivel: {
            valor: [125, 140, 160, 185, 210],
            costeEnergia: [32, 35, 38, 42, 46],
        },
    },
};

export const CORTE_PODEROSO_MAX: Habilidad = {
    id: 'skill-warrior-power-cleave-3',
    nombre: 'Corte Poderoso.Max',
    descripcion: 'La manifestación definitiva del poder del Guerrero. Un solo corte capaz de partir montañas y voluntades, ignorando un porcentaje de la armadura enemiga.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 21,
    escalaCon: [{ atributo: 'fuerza', modificador: 2.2 }],
    efectosSecundarios: [{ efectoId: 'reduccionDefensa', probabilidad: 0.5, duracion: 3, valorFijo: '-25%' }],
    evolucionDe: 'skill-warrior-power-cleave-2',
    maestria: {
        costeMejora: [4, 5, 6, 7],
        efectosPorNivel: {
            valor: [250, 280, 310, 345, 380],
            costeEnergia: [45, 49, 54, 60, 66],
        },
    },
};
