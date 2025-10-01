/**
 * @fileoverview Grimorio Forjado: Segundo Aliento.Max.
 * Evolución final de la habilidad de curación del Guerrero.
 */
import type { Habilidad } from "@/lib/types";

export const SEGUNDO_ALIENTO_MAX: Habilidad = {
    id: 'skill-warrior-second-wind-max',
    nombre: 'Segundo Aliento.Max',
    descripcion: 'La encarnación de la tenacidad. Te niegas a caer, restaurando una enorme cantidad de HP en un instante.',
    tipo: 'Curación',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 27, // Nivel de desbloqueo ajustado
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
