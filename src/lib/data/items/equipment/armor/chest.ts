/**
 * @fileOverview Define las armaduras de pecho del juego.
 */
import type { EquipmentItem } from '@/lib/types';

export const STALWART_RECRUIT_ARMOR: EquipmentItem = {
  id: 'novice-tank-chest',
  nombre: 'Armadura de Recluta Endeble',
  stats: {
    'vitalidad': '+3',
    'constitucion': '+1',
  },
  type: 'pecho',
  class: 'novice',
  rarity: 'common',
  precioCompra: 250,
  precioVenta: 62,
};

export const VANGUARD_RECRUIT_GARB: EquipmentItem = {
    id: 'novice-str-chest',
    nombre: 'Atuendo de Vanguardia de Recluta',
    stats: {
        'fuerza': '+2',
    },
    type: 'pecho',
    class: 'novice',
    rarity: 'common',
    precioCompra: 220,
    precioVenta: 55,
};


export const ALL_CHEST_ARMOR = [STALWART_RECRUIT_ARMOR, VANGUARD_RECRUIT_GARB];
