/**
 * @fileOverview Define el plano para el monstruo Rey Slime de Sintaxis.
 */

import type { Enemy } from '@/lib/types';
import { PIEL_LOBO } from '../../items/materials';
import { CODEX_DEL_NOVATO } from '../../items/equipment';
import { POCION_CURACION_PEQUENA } from '../../items/consumables';

export const SYNTAX_SLIME_KING: Enemy = {
    id: 'boss-syntax-slime-king',
    name: 'Rey Slime de Sintaxis',
    enemyType: 'Aberración de Código',
    enemyMood: 'Burbujeante y Agresivo',
    specialCharacteristics: [
        'Hecho de código gelatinoso.',
        'Puede dividir su atención.',
        'Vulnerable a los ataques de tipo "Refactorización".'
    ],
    suggestedStrategy: 'Es lento, pero sus ataques de área pueden ser peligrosos. Concéntrate en ataques individuales y potentes para reducir su masa antes de que te abrume.',
    hp: 150,
    maxHp: 150,
    avatarUrl: 'https://picsum.photos/seed/slimeking/400/400',
    imageHint: 'green slime monster',
    battleRewards: {
        xpGained: 10,
        codexGained: 10,
        loot: [
            {...PIEL_LOBO, cantidad: 1},
            {...POCION_CURACION_PEQUENA, cantidad: 1},
            {...CODEX_DEL_NOVATO, cantidad: 1}
        ]
    }
};
