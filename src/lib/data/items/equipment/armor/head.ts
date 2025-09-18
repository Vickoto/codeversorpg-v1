/**
 * @fileOverview Define los cascos y yelmos del juego.
 */
import type { EquipmentItem } from '@/lib/types';

export const STALWART_RECRUIT_HELM: EquipmentItem = {
  id: 'novice-tank-head',
  nombre: 'Yelmo de Recluta Endeble',
  stats: {
    'vitalidad': '+2',
  },
  type: 'cabeza',
  class: 'novice',
  rarity: 'common',
};

export const VANGUARD_RECRUIT_HOOD: EquipmentItem = {
    id: 'novice-str-head',
    nombre: 'Capucha de Vanguardia de Recluta',
    stats: {
        'fuerza': '+1',
    },
    type: 'cabeza',
    class: 'novice',
    rarity: 'common',
};

export const ALL_HEAD_ARMOR = [STALWART_RECRUIT_HELM, VANGUARD_RECRUIT_HOOD];
