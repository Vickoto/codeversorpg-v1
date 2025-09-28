/**
 * @fileOverview Pergamino de Aturdimiento.
 * Define el efecto de estado universal 'Aturdimiento'.
 */

import type { EfectoDeEstado } from '@/lib/types';

export const EFECTO_ATURDIMIENTO: EfectoDeEstado = {
    id: 'aturdimiento',
    nombre: 'Aturdimiento',
    descripcion: 'El objetivo pierde su próximo turno.',
    tipo: 'Debuff',
};
