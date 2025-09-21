/**
 * @fileOverview Define el plano para el Maniquí del Dragón Infernal.
 * Un enemigo de prueba diseñado para tener alta resistencia y permitir
 * pruebas de daño sostenido.
 */

import type { Enemy } from '@/lib/types';

export const INFERNAL_DRAGON_DUMMY: Enemy = {
    id: 'dummy-infernal-dragon',
    name: 'Maniquí del Dragón Infernal',
    enemyType: 'Constructo de Prueba',
    enemyMood: 'Paciente e Implacable',
    specialCharacteristics: [
        'Resistencia masiva.',
        'Ataques predecibles pero constantes.',
        'No otorga recompensas.'
    ],
    suggestedStrategy: 'Este es un saco de boxeo glorificado. Usa todas tus habilidades y combos para medir tu DPS (Daño Por Segundo) y la gestión de tus recursos en un combate largo.',
    hp: 1000,
    maxHp: 1000,
    avatarUrl: 'https://picsum.photos/seed/infernaldragon/400/400',
    battleSpriteUrl: '/sprites/monster/infernal_dragon_sim.png',
    imageHint: 'red dragon monster',
    battleRewards: {
        xpGained: 0,
        xpJobGained: 0,
        codexGained: 0,
        loot: []
    }
};
