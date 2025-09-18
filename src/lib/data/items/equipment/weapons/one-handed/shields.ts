/**
 * @fileOverview Define los escudos del juego.
 */
import type { EquipmentItem } from '@/lib/types';

export const NOVICE_SHIELD: EquipmentItem = {
    id: 'novice-shield',
    nombre: 'Escudo de Madera de Recluta',
    stats: {
        'Defensa': '+5',
    },
    type: 'escudo',
    class: 'novice',
    rarity: 'common',
};

export const ALL_SHIELDS = [NOVICE_SHIELD];
