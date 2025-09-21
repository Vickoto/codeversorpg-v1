/**
 * @fileOverview Define el plano para el Maniquí del Goblin.
 * Un enemigo de prueba de bajo nivel.
 */

import type { Enemy } from '@/lib/types';

export const GOBLIN_DUMMY: Enemy = {
    id: 'dummy-goblin',
    name: 'Maniquí del Goblin',
    enemyType: 'Constructo de Prueba',
    enemyMood: 'Básico y Predecible',
    specialCharacteristics: [
        'Estadísticas de nivel bajo.',
        'Perfecto para probar mecánicas fundamentales.'
    ],
    suggestedStrategy: 'Usa este maniquí para calibrar el daño de tus habilidades de nivel bajo y el efecto de tus primeros equipos.',
    hp: 100,
    maxHp: 100,
    avatarUrl: 'https://picsum.photos/seed/goblindummy/400/400',
    battleSpriteUrl: '/sprites/monster/goblin_dummy_sim.png',
    imageHint: 'small goblin monster',
    battleRewards: {
        xpGained: 0,
        xpJobGained: 0,
        codexGained: 0,
        loot: []
    }
};
