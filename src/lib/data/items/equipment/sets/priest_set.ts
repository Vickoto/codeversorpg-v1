/**
 * @fileOverview Define el conjunto de equipo legendario para la clase Sacerdote.
 */

import type { EquipmentItem } from '@/lib/types';

// --- Armas ---
export const CETRO_LUZ_ALBA: EquipmentItem = {
    id: 'set-priest-weapon',
    nombre: 'Cetro de la Luz del Alba',
    stats: {
        'Daño Mágico': '70-100',
        'inteligencia': '+25',
        'potenciaCuracion': '+15%',
        'Efecto': 'Recupera 4% de Maná por golpe básico.',
    },
    type: 'arma',
    class: 'priest',
    rarity: 'legendary',
    precioCompra: 52000,
    precioVenta: 13000,
};

// --- Armadura ---
export const MITRA_VIDA_RADIANT: EquipmentItem = {
    id: 'set-priest-head',
    nombre: 'Mitra de la Vida Radiante',
    stats: { 'inteligencia': '+18', 'vitalidad': '+10' },
    type: 'cabeza',
    class: 'priest',
    rarity: 'legendary',
    precioCompra: 21000,
    precioVenta: 5250,
};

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

export const GUANTES_BENDICION: EquipmentItem = {
    id: 'set-priest-gloves',
    nombre: 'Guantes de la Bendición',
    stats: { 'inteligencia': '+15', 'potenciaCuracion': '+10%' },
    type: 'guantes',
    class: 'priest',
    rarity: 'legendary',
    precioCompra: 19000,
    precioVenta: 4750,
};

export const FAJA_FE_INQUEBRANTABLE: EquipmentItem = {
    id: 'set-priest-legs',
    nombre: 'Faja de Fe Inquebrantable',
    stats: { 'vitalidad': '+18', 'resistenciaEstados': '+10%' },
    type: 'piernas',
    class: 'priest',
    rarity: 'legendary',
    precioCompra: 23000,
    precioVenta: 5750,
};

export const SANDALIAS_PEREGRINO: EquipmentItem = {
    id: 'set-priest-feet',
    nombre: 'Sandalias del Peregrino',
    stats: { 'vitalidad': '+12', 'constitucion': '+5' },
    type: 'pies',
    class: 'priest',
    rarity: 'legendary',
    precioCompra: 15000,
    precioVenta: 3750,
};

export const PRIEST_LEGENDARY_SET: EquipmentItem[] = [
    MITRA_VIDA_RADIANT,
    HABITO_SANTIFICADO,
    GUANTES_BENDICION,
    FAJA_FE_INQUEBRANTABLE,
    SANDALIAS_PEREGRINO,
    CETRO_LUZ_ALBA,
];
