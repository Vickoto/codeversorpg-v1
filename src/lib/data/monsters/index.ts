/**
 * @fileOverview Exporta todos los monstruos del juego.
 */

import { ALL_PROLOGUE_MONSTERS } from './prologue';
import { PROLOGUE_CHAPTER_BOSS } from './prologue/chapter_boss';

export const ALL_MONSTERS = [
    ...ALL_PROLOGUE_MONSTERS,
];

export { PROLOGUE_CHAPTER_BOSS };
export * from './prologue/syntax_slime_king';
