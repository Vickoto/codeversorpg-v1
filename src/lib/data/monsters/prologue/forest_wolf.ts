/**
 * @fileOverview Define los planos para los lobos del bosque.
 */

import type { Enemy } from '@/lib/types';
import { FRAGMENTO_MEDALLA_BOSQUE } from '../../items/mission';
import { PIEL_LOBO } from '../../items/materials';

export const FOREST_WOLF: Enemy = {
    id: 'monster-forest-wolf',
    name: 'Lobo del Bosque',
    enemyType: 'Bestia',
    enemyMood: 'Cazador sigiloso',
    specialCharacteristics: [
        'Trabaja en manada.',
        'Ataques rápidos y precisos.',
        'Vulnerable al fuego.'
    ],
    suggestedStrategy: 'Controla el número de enemigos. No dejes que te rodeen. El fuego es muy efectivo.',
    hp: 80,
    maxHp: 80,
    avatarUrl: 'https://picsum.photos/seed/forestwolf/400/400',
    imageHint: 'fantasy wolf',
    battleRewards: {
        xpGained: 12,
        xpJobGained: 8,
        codexGained: 8,
        loot: [
            {...PIEL_LOBO, cantidad: 1}
        ]
    }
};

export const FOREST_WOLF_ALPHA: Enemy = {
    id: 'boss-forest-wolf-alpha',
    name: 'Lobo Alfa del Bosque',
    enemyType: 'Jefe de Zona',
    enemyMood: 'Líder imponente',
    specialCharacteristics: [
        'Aullido que potencia a otros lobos.',
        'Ataque de carga devastador.',
        'Alta agilidad.'
    ],
    suggestedStrategy: 'Derrótalo a él primero para debilitar a la manada. Prepárate para esquivar su ataque de carga.',
    hp: 300,
    maxHp: 300,
    avatarUrl: 'https://picsum.photos/seed/wolfalpha/400/400',
    imageHint: 'giant monster wolf',
    battleRewards: {
        xpGained: 60,
        xpJobGained: 40,
        codexGained: 30,
        loot: [
            FRAGMENTO_MEDALLA_BOSQUE,
            { ...PIEL_LOBO, cantidad: 3 }
        ]
    }
};
