/**
 * @fileOverview Define los objetos consumibles básicos del juego.
 */

import type { InventoryItem } from '@/lib/types';

export const POCION_CURACION_PEQUENA: InventoryItem = {
    id: 'consumable-hp-potion-small',
    nombre: 'Poción de Curación Pequeña',
    descripcion: 'Una poción simple que restaura una pequeña cantidad de HP.',
    cantidad: 1,
    precioCompra: 50,
    precioVenta: 12,
    efecto: { tipo: 'curacion', valor: 50 },
    objetivo: 'Aliado',
};

export const POCION_MANA_PEQUENA: InventoryItem = {
    id: 'consumable-mp-potion-small',
    nombre: 'Poción de Maná Pequeña',
    descripcion: 'Una poción simple que restaura una pequeña cantidad de Maná.',
    cantidad: 1,
    precioCompra: 75,
    precioVenta: 18,
    efecto: { tipo: 'restaurarMana', valor: 30 },
    objetivo: 'Aliado',
};
