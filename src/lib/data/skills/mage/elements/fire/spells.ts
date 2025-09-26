/**
 * @fileoverview Grimorio de Hechizos de Fuego (Activos).
 * Forjado bajo la Ley de la Maestría por Práctica y el Sacrificio Ascendente.
 */

import type { Habilidad } from '@/lib/types';

export const PIRO: Habilidad = {
    id: 'skill-mage-fire-1',
    nombre: 'Piro',
    descripcion: 'Un hechizo de fuego fundamental. Lanza una esfera ígnea que inflige daño y tiene probabilidad de aplicar Quemadura. Con la práctica constante, este hechizo puede evolucionar a formas más devastadoras como Piro+ y Piro++. ',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'Mago',
    nivelRequerido: 1,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.1 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'quemadura', probabilidad: 0.3, duracion: 3 }],
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-mage-fire-2',
    },
    maestria: {
        costeMejora: [], // No se mejora con PJ
        efectosPorNivel: { 
            valor: [30, 38, 47, 58, 70],
            costeMana: [10, 12, 14, 17, 20],
        },
    },
};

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

export const PIRO_PLUS_PLUS: Habilidad = {
    id: 'skill-mage-fire-3',
    nombre: 'Piro++',
    descripcion: 'La manifestación definitiva del hechizo Piro. Un sol en miniatura que incinera a tus enemigos.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'Mago',
    nivelRequerido: 1,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.6 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'quemadura', probabilidad: 0.5, duracion: 4 }],
    evolucionDe: 'skill-mage-fire-2',
    maestria: {
        costeMejora: [],
        efectosPorNivel: { 
            valor: [150, 170, 190, 215, 250],
            costeMana: [30, 35, 41, 48, 55],
        },
    },
};


export const ALL_FIRE_SPELLS = [PIRO, PIRO_PLUS, PIRO_PLUS_PLUS];
