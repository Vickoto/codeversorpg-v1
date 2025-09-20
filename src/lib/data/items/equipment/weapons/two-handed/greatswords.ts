/**
 * @fileOverview Define los mandobles y espadas a dos manos del juego.
 */
import type { EquipmentItem } from '@/lib/types';

export const NOVICE_2H_SWORD: EquipmentItem = {
    id: 'novice-2h-sword',
    nombre: 'Mandoble de Recluta',
    stats: {
        'Daño': '15-25',
    },
    type: 'armaDosManos',
    class: 'novice',
    rarity: 'common',
    precioCompra: 200,
    precioVenta: 50,
};

export const ALL_GREATSWORDS = [NOVICE_2H_SWORD];
