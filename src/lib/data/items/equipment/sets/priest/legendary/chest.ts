/**
 * @fileOverview Armadura de pecho legendaria del Sacerdote.
 */

import type { EquipmentItem } from '@/lib/types';

export const HABITO_SANTIFICADO: EquipmentItem = {
    id: 'set-priest-chest',
    nombre: 'Hábito Santificado',
    stats: { 'inteligencia': '+22', 'vitalidad': '+15', 'defensaFisica': '+10%' },
    type: 'pecho',
    class: 'priest',
    rarity: 'legendary',
    precioCompra: 31000,
    precioVenta: 7750,
};
