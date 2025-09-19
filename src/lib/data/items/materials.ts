/**
 * @fileOverview Define los materiales de crafteo básicos del juego.
 */

import type { InventoryItem } from '@/lib/types';

export const PIEL_LOBO: InventoryItem = {
    id: 'material-wolf-pelt',
    nombre: 'Piel de Lobo',
    descripcion: 'Una piel de lobo común, útil para sastrería básica.',
    cantidad: 1,
    precioCompra: 20,
    precioVenta: 5,
};

export const HIERBA_COMUN: InventoryItem = {
    id: 'material-common-herb',
    nombre: 'Hierba Común',
    descripcion: 'Una hierba que se encuentra en casi todas partes. Ingrediente básico para alquimia.',
    cantidad: 1,
    precioCompra: 10,
    precioVenta: 2,
};
