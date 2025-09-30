/**
 * @fileOverview Pergamino de Vulnerabilidad.
 * Define el efecto de estado universal 'Vulnerable'.
 */

import type { EfectoDeEstado } from '@/lib/types';

export const EFECTO_VULNERABLE: EfectoDeEstado = {
    id: 'vulnerable',
    nombre: 'Vulnerable',
    descripcion: 'Aumenta todo el daño recibido.',
    tipo: 'Debuff',
};
