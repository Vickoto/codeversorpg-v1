/**
 * @fileOverview Pergamino de Bono de Fuerza.
 * Define el efecto de estado universal 'Bono de Fuerza'.
 */

import type { EfectoDeEstado } from '@/lib/types';

export const EFECTO_BONO_FUERZA: EfectoDeEstado = {
    id: 'bonoFuerza',
    nombre: 'Fuerza Aumentada',
    descripcion: 'Aumenta temporalmente el atributo de Fuerza.',
    tipo: 'Buff',
    bonoEstadistica: {
        atributo: 'fuerza',
        valor: '+15%',
    },
};
