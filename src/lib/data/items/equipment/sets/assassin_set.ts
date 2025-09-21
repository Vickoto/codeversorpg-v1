/**
 * @fileOverview Define el conjunto de equipo legendario para la clase Asesino.
 */

import type { EquipmentItem } from '@/lib/types';

// --- Armas ---
export const DAGAS_SILENCIO: EquipmentItem = {
    id: 'set-assassin-weapon',
    nombre: 'Dagas del Silencio',
    stats: {
        'Daño': '80-110',
        'agilidad': '+25',
        'probCritico': '+10%',
        'Efecto': 'Recupera 5% de Energía por golpe básico.',
    },
    type: 'arma',
    class: 'assassin',
    rarity: 'legendary',
    precioCompra: 50000,
    precioVenta: 12500,
};

// --- Armadura ---
export const CAPUCHA_NOCHE_ETERNA: EquipmentItem = {
    id: 'set-assassin-head',
    nombre: 'Capucha de la Noche Eterna',
    stats: { 'agilidad': '+15', 'destreza': '+10' },
    type: 'cabeza',
    class: 'assassin',
    rarity: 'legendary',
    precioCompra: 20000,
    precioVenta: 5000,
};

export const CORAZA_SOMBRA_FUGAS: EquipmentItem = {
    id: 'set-assassin-chest',
    nombre: 'Coraza de Sombra Fugaz',
    stats: { 'agilidad': '+20', 'evasion': '+5%' },
    type: 'pecho',
    class: 'assassin',
    rarity: 'legendary',
    precioCompra: 30000,
    precioVenta: 7500,
};

export const GUANTES_CARICIA_LETAL: EquipmentItem = {
    id: 'set-assassin-gloves',
    nombre: 'Guantes de la Caricia Letal',
    stats: { 'destreza': '+15', 'dañoCritico': '+20%' },
    type: 'guantes',
    class: 'assassin',
    rarity: 'legendary',
    precioCompra: 18000,
    precioVenta: 4500,
};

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

export const BOTAS_SENDERO_OCULTO: EquipmentItem = {
    id: 'set-assassin-feet',
    nombre: 'Botas del Sendero Oculto',
    stats: { 'agilidad': '+12', 'movimiento': '+1' },
    type: 'pies',
    class: 'assassin',
    rarity: 'legendary',
    precioCompra: 15000,
    precioVenta: 3750,
};

export const ASSASSIN_LEGENDARY_SET: EquipmentItem[] = [
    CAPUCHA_NOCHE_ETERNA,
    CORAZA_SOMBRA_FUGAS,
    GUANTES_CARICIA_LETAL,
    CALZAS_PASO_FANTASMAL,
    BOTAS_SENDERO_OCULTO,
    DAGAS_SILENCIO,
];
