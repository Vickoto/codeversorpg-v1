/**
 * @fileOverview Pergamino de Regeneración del Novato.
 * Define el efecto de estado universal 'Regeneración del Novato'.
 */

import type { EfectoDeEstado } from '@/lib/types';

export const EFECTO_REGENERACION_NOVATO: EfectoDeEstado = {
    id: 'regeneracionNovato',
    nombre: 'Regeneración del Novato',
    descripcion: 'Una curación por tiempo que escala con la vitalidad única del Novato.',
    tipo: 'HoT',
    escalaCon: [{ atributo: 'hpMax', modificador: 0.10 }], // 10% del HP máximo como curación base
};
