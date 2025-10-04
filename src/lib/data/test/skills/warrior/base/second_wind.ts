/**
 * @fileoverview Grimorio Forjado: Segundo Aliento() (Base).
 * Contiene la definición de la habilidad de curación del Guerrero.
 * v3.0: Se imbuye con el efecto de curación por tiempo (HoT) 'Regeneración Vital'.
 */
import type { Habilidad } from '@/lib/types';

export const SEGUNDO_ALIENTO: Habilidad = {
    id: 'skill-warrior-second-wind',
    nombre: 'Segundo Aliento()',
    descripcion: 'Recupera una pequeña cantidad de HP al instante y aplica Regeneración Vital, curándote durante varios turnos.',
    tipo: 'Curación',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 7,
    escalaCon: [{ atributo: 'vitalidad', modificador: 1.5 }],
    efectosSecundarios: [{ tipo: 'HoT', efectoId: 'regeneracionVital', probabilidad: 1.0, duracion: 3 }],
    maestria: {
        costeMejora: [2, 2, 3, 4],
        efectosPorNivel: {
            valor: [40, 50, 60, 75, 90], // Curación inicial
            costeEnergia: [18, 20, 23, 26, 30]
        },
    },
};
