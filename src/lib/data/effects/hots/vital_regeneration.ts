/**
 * @fileOverview Pergamino de Regeneración Vital.
 * Define el efecto de estado universal 'Regeneración Vital', una curación
 * por tiempo que escala con la vida máxima del taumaturgo.
 */

import type { EfectoDeEstado } from '@/lib/types';

export const EFECTO_REGENERACION_VITAL: EfectoDeEstado = {
    id: 'regeneracionVital',
    nombre: 'Regeneración Vital',
    descripcion: 'Una curación por tiempo que escala con la vitalidad y resistencia del taumaturgo.',
    tipo: 'HoT',
    escalaCon: [{ atributo: 'hpMax', modificador: 0.10 }], // 10% del HP máximo como curación base
};
