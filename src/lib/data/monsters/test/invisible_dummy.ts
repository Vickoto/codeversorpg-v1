/**
 * @fileOverview Define el plano para el Adversario Invisible.
 * Un enemigo de prueba diseñado para otorgar recompensas específicas al ser "derrotado".
 */

import type { Enemy } from '@/lib/types';
import { INVISIBLE_DUMMY_LOOT } from '@/lib/data/loot-tables';

export const INVISIBLE_DUMMY_MONSTER: Enemy = {
    id: 'dummy-invisible',
    name: 'Adversario Invisible',
    enemyType: 'Constructo de Prueba',
    enemyMood: 'Etéreo',
    specialCharacteristics: [
        'No puede ser visto ni atacado.',
        'Existe solo para entregar su botín.'
    ],
    suggestedStrategy: 'Simplemente reclama tu victoria.',
    hp: 1,
    maxHp: 1,
    avatarUrl: 'https://picsum.photos/seed/invisible/400/400',
    battleSpriteUrl: '/sprites/invisible_dummy.png', // A transparent png
    imageHint: 'empty background',
    battleRewards: INVISIBLE_DUMMY_LOOT,
};
