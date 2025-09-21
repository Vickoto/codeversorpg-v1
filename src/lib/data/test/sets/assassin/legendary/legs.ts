/**
 * @fileOverview Pantalones legendarios del Asesino.
 */

import type { EquipmentItem } from '@/lib/types';

export const CALZAS_PASO_FANTASMAL: EquipmentItem = {
    id: 'set-assassin-legs',
    nombre: 'Calzas del Paso Fantasmal',
    stats: { 'agilidad': '+18', 'velocidadAtaque': '+5%' },
    type: 'piernas',
    class: 'assassin',
    rarity: 'legendary',
    precioCompra: 22000,
    precioVenta: 5500,
};
