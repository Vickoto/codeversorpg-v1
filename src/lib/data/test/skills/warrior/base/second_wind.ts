/**
 * @fileoverview Grimorio Forjado: Segundo Aliento() (Base).
 * Contiene la definición de la habilidad de curación del Guerrero.
 * v2.0: Se convierte en un linaje de habilidad.
 */
import type { Habilidad } from '@/lib/types';

export const SEGUNDO_ALIENTO: Habilidad = {
    id: 'skill-warrior-second-wind',
    nombre: 'Segundo Aliento()',
    descripcion: 'Recupera una pequeña cantidad de HP. Su efectividad aumenta con tu Vitalidad. Puede evolucionar.',
    tipo: 'Curación',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 7,
    escalaCon: [{ atributo: 'vitalidad', modificador: 2.5 }],
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-second-wind-pro',
    },
    maestria: {
        costeMejora: [2, 2, 3, 4],
        efectosPorNivel: {
            valor: [50, 65, 80, 100, 120],
            costeEnergia: [18, 20, 23, 26, 30]
        },
    },
};


export const SEGUNDO_ALIENTO_PRO: Habilidad = {
    id: 'skill-warrior-second-wind-pro',
    nombre: 'Segundo Aliento.Pro',
    descripcion: 'Canalizas tu voluntad de sobrevivir, recuperando una cantidad considerable de HP. Puede evolucionar a .Max.',
    tipo: 'Curación',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 17, 
    escalaCon: [{ atributo: 'vitalidad', modificador: 3.0 }],
    evolucionDe: 'skill-warrior-second-wind',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-second-wind-max',
    },
    maestria: {
        costeMejora: [2, 3, 3, 4],
        efectosPorNivel: { 
            valor: [150, 170, 190, 215, 240],
            costeEnergia: [35, 38, 42, 47, 52],
        },
    },
};

export const SEGUNDO_ALIENTO_MAX: Habilidad = {
    id: 'skill-warrior-second-wind-max',
    nombre: 'Segundo Aliento.Max',
    descripcion: 'La encarnación de la tenacidad. Te niegas a caer, restaurando una enorme cantidad de HP en un instante.',
    tipo: 'Curación',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 27,
    escalaCon: [{ atributo: 'vitalidad', modificador: 3.5 }],
    evolucionDe: 'skill-warrior-second-wind-pro',
    maestria: {
        costeMejora: [5, 6, 7, 8],
        efectosPorNivel: { 
            valor: [280, 310, 340, 375, 410],
            costeEnergia: [50, 55, 61, 68, 75],
        },
    },
};
