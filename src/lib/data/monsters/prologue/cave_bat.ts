/**
 * @fileOverview Define los planos para los murciélagos de cueva.
 */

import type { Enemy } from '@/lib/types';
import { FRAGMENTO_MEDALLA_CUEVA } from '../../items/mission';
import { POCION_CURACION_PEQUENA } from '../../items/consumables';

export const CAVE_BAT: Enemy = {
    id: 'monster-cave-bat',
    name: 'Murciélago de Cueva',
    enemyType: 'Bestia',
    enemyMood: 'Agresivo en la oscuridad',
    specialCharacteristics: [
        'Ataques rápidos y evasivos.',
        'Sensible al sonido.',
        'Vulnerable a ataques de área.'
    ],
    suggestedStrategy: 'Usa ataques que no puedan fallar o que golpeen a varios objetivos para contrarrestar su agilidad.',
    hp: 60,
    maxHp: 60,
    avatarUrl: 'https://picsum.photos/seed/cavebat/400/400',
    imageHint: 'monster bat flying',
    battleRewards: {
        xpGained: 10,
        xpJobGained: 7,
        codexGained: 5,
        loot: []
    }
};

export const CAVE_BAT_MATRIARCH: Enemy = {
    id: 'boss-cave-bat-matriarch',
    name: 'Murciélago Matriarca',
    enemyType: 'Jefe de Zona',
    enemyMood: 'Protectora y Feroz',
    specialCharacteristics: [
        'Puede llamar a murciélagos menores.',
        'Usa un grito sónico que aturde.',
        'Alta resistencia a ataques físicos.'
    ],
    suggestedStrategy: 'Acaba con los murciélagos menores rápidamente. Prepárate para el aturdimiento y usa ataques mágicos si es posible.',
    hp: 250,
    maxHp: 250,
    avatarUrl: 'https://picsum.photos/seed/batmatriarch/400/400',
    imageHint: 'giant monster bat',
    battleRewards: {
        xpGained: 50,
        xpJobGained: 35,
        codexGained: 25,
        loot: [
            FRAGMENTO_MEDALLA_CUEVA,
            { ...POCION_CURACION_PEQUENA, cantidad: 2 }
        ]
    }
};
