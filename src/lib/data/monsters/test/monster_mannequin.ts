/**
 * @fileOverview Define el plano para el Maniquí de Monstruo base.
 * Una entidad neutral sin alma, lista para ser poseída.
 */

import type { Enemy } from '@/lib/types';

export const MONSTER_MANNEQUIN: Enemy = {
    id: 'dummy-monster-mannequin',
    name: 'Maniquí de Adversario',
    enemyType: 'Constructo Neutral',
    enemyMood: 'Inerte',
    specialCharacteristics: [
        'Un recipiente vacío.',
        'Selecciona un alma de la bolsa para comenzar la simulación.'
    ],
    suggestedStrategy: 'No puedes luchar contra un eco. Dale una forma.',
    hp: 1,
    maxHp: 1,
    avatarUrl: 'https://picsum.photos/seed/monsterdummy/400/400',
    battleSpriteUrl: 'https://picsum.photos/seed/monsterdummy/400/400',
    imageHint: 'stone statue monster',
    battleRewards: {
        xpGained: 0,
        xpJobGained: 0,
        codexGained: 0,
        loot: []
    }
};
