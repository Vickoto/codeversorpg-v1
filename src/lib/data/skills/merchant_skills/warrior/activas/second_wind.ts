/**
 * @fileoverview Pergamino de Venta: Linaje de Segundo Aliento.
 * Contiene la definición de la habilidad de curación del Guerrero y sus evoluciones,
 * destinada a ser vendida por el Mercader de Habilidades.
 * v2.0: Se ajusta el nivel requerido a 1.
 */

import type { Habilidad } from "@/lib/types";

// --- Habilidad Base ---
export const SEGUNDO_ALIENTO: Habilidad = {
    id: 'skill-warrior-second-wind',
    nombre: 'Segundo Aliento()',
    descripcion: 'Recupera una pequeña cantidad de HP. Su efectividad aumenta con tu Vitalidad.',
    tipo: 'Curación',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 1, // Talento de tutor, no ligado a nivel de Job
    escalaCon: [{ atributo: 'vitalidad', modificador: 2.5 }],
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-second-wind-2',
    },
    maestria: {
        costeMejora: [],
        efectosPorNivel: { 
            valor: [50, 65, 80, 100, 120],
            costeEnergia: [18, 20, 23, 26, 30]
        },
    },
};

// --- Evolución Pro ---
export const SEGUNDO_ALIENTO_PRO: Habilidad = {
    id: 'skill-warrior-second-wind-2',
    nombre: 'Segundo Aliento.Pro',
    descripcion: 'Canalizas tu voluntad de sobrevivir, recuperando una cantidad considerable de HP. Puede evolucionar a .Max.',
    tipo: 'Curación',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 1, 
    escalaCon: [{ atributo: 'vitalidad', modificador: 3.0 }],
    evolucionDe: 'skill-warrior-second-wind',
    evoluciones: {
        nivelMaestriaRequerido: 5,
        siguienteHabilidadId: 'skill-warrior-second-wind-3',
    },
    maestria: {
        costeMejora: [],
        efectosPorNivel: { 
            valor: [150, 170, 190, 215, 240],
            costeEnergia: [35, 38, 42, 47, 52],
        },
    },
};

// --- Evolución Max ---
export const SEGUNDO_ALIENTO_MAX: Habilidad = {
    id: 'skill-warrior-second-wind-3',
    nombre: 'Segundo Aliento.Max',
    descripcion: 'La encarnación de la tenacidad. Te niegas a caer, restaurando una enorme cantidad de HP en un instante.',
    tipo: 'Curación',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 1,
    escalaCon: [{ atributo: 'vitalidad', modificador: 3.5 }],
    evolucionDe: 'skill-warrior-second-wind-2',
    maestria: {
        costeMejora: [],
        efectosPorNivel: { 
            valor: [280, 310, 340, 375, 410],
            costeEnergia: [50, 55, 61, 68, 75],
        },
    },
};
