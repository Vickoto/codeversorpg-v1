/**
 * @fileOverview Define el plano para el jefe de capítulo del prólogo.
 */

import type { Enemy } from '@/lib/types';
import { CORAZON_DEL_COMPILADOR } from '../../items/mission';

export const PROLOGUE_CHAPTER_BOSS: Enemy = {
    id: 'boss-prologue-chapter-boss',
    name: 'El Compilador Corrupto',
    enemyType: 'Jefe de Capítulo',
    enemyMood: 'Caótico y Multiforme',
    specialCharacteristics: [
        'Puede cambiar sus vulnerabilidades y resistencias a mitad de combate.',
        'Genera "Errores de Sintaxis" (adds) que lo curan.',
        'Lanza un ataque "Buffer Overflow" que inflige daño masivo si no se interrumpe.'
    ],
    suggestedStrategy: 'Observa sus cambios de estado y adapta tus ataques. Prioriza eliminar los Errores de Sintaxis. Guarda una habilidad de alto impacto para interrumpir su ataque canalizado.',
    hp: 1000,
    maxHp: 1000,
    avatarUrl: 'https://picsum.photos/seed/chapterboss1/400/400',
    imageHint: 'abstract code monster',
    battleRewards: {
        xpGained: 200,
        xpJobGained: 150,
        codexGained: 100,
        loot: [
            CORAZON_DEL_COMPILADOR,
        ]
    }
};
