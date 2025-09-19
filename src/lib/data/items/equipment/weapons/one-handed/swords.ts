/**
 * @fileOverview Define las espadas de una mano del juego.
 */
import type { EquipmentItem } from '@/lib/types';

export const NOVICE_SWORD: EquipmentItem = {
    id: 'novice-sword',
    nombre: 'Espada Corta de Recluta',
    stats: {
        'Daño': '3-5',
    },
    type: 'arma',
    class: 'novice',
    rarity: 'common',
    precioCompra: 120,
    precioVenta: 30,
};

export const ALL_SWORDS = [NOVICE_SWORD];
