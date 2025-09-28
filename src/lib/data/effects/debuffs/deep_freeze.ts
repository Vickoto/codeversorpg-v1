/**
 * @fileOverview Pergamino de Congelación Profunda.
 * Define el efecto de estado universal 'Congelación Profunda'.
 */

import type { EfectoDeEstado } from '@/lib/types';

export const EFECTO_CONGELACION_PROFUNDA: EfectoDeEstado = {
    id: 'congelacionProfunda',
    nombre: 'Congelación Profunda',
    descripcion: 'Reduce la Agilidad y la Velocidad de Ataque del objetivo.',
    tipo: 'Debuff',
    // El valor del debuff se definirá en la habilidad que lo aplica.
};
