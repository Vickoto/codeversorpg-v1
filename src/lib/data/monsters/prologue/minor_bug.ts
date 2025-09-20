/**
 * @fileOverview Define el plano para el monstruo Bug Menor.
 */

import type { Enemy } from '@/lib/types';
import { HIERBA_COMUN } from '../../items/materials';

export const MINOR_BUG: Enemy = {
    id: 'monster-minor-bug',
    name: 'Bug Menor',
    enemyType: 'Error de Código',
    enemyMood: 'Errático y predecible',
    specialCharacteristics: [
        'Corrupción de bajo nivel.',
        'Fácil de depurar.',
        'Aparece en enjambres.'
    ],
    suggestedStrategy: 'No requiere una estrategia compleja. Usa ataques básicos para conservar recursos.',
    hp: 40,
    maxHp: 40,
    avatarUrl: 'https://picsum.photos/seed/minorbug/400/400',
    imageHint: 'small insect monster',
    battleRewards: {
        xpGained: 5,
        xpJobGained: 3,
        codexGained: 2,
        loot: [
            {...HIERBA_COMUN, cantidad: 1}
        ]
    }
};
