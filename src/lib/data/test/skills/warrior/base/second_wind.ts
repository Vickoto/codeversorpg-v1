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
