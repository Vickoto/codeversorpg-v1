/**
 * @fileOverview Pergamino de Cuchilla de Viento.
 * Define el efecto de estado universal 'Cuchilla de Viento'.
 */

import type { EfectoDeEstado } from '@/lib/types';

export const EFECTO_CUCHILLA_VIENTO: EfectoDeEstado = {
    id: 'cuchillaViento',
    nombre: 'Cuchilla de Viento',
    descripcion: 'Inflige daño de viento continuo que ignora parte de la armadura.',
    tipo: 'DoT',
    dañoBase: 8,
    escalaCon: [{ atributo: 'inteligencia', modificador: 0.15 }],
};
