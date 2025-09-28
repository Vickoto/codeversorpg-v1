/**
 * @fileOverview Pergamino de Quemadura.
 * Define el efecto de estado universal 'Quemadura'.
 */

import type { EfectoDeEstado } from '@/lib/types';

export const EFECTO_QUEMADURA: EfectoDeEstado = {
    id: 'quemadura',
    nombre: 'Quemadura',
    descripcion: 'Inflige daño de fuego continuo, ignorando parte de la armadura.',
    tipo: 'DoT',
    dañoBase: 10,
    escalaCon: [{ atributo: 'inteligencia', modificador: 0.2 }],
};
