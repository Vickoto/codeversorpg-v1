/**
 * @fileOverview Unifica y exporta todos los conjuntos de equipo de clase de prueba.
 */

import { WARRIOR_LEGENDARY_SET } from './warrior/legendary';
import { MAGE_LEGENDARY_SET } from './mage/legendary';
import { PRIEST_LEGENDARY_SET } from './priest/legendary';
import { RANGER_LEGENDARY_SET } from './ranger/legendary';
import { ASSASSIN_LEGENDARY_SET } from './assassin/legendary';
import { NOVICE_SETS } from './novice';

export const ALL_CLASS_SETS = {
    Novato: NOVICE_SETS,
    Guerrero: [{ name: 'Set Legendario de Guerrero', items: WARRIOR_LEGENDARY_SET }],
    Mago: [{ name: 'Set Legendario de Mago', items: MAGE_LEGENDARY_SET }],
    Sacerdote: [{ name: 'Set Legendario de Sacerdote', items: PRIEST_LEGENDARY_SET }],
    Guardabosques: [{ name: 'Set Legendario de Guardabosques', items: RANGER_LEGENDARY_SET }],
    Asesino: [{ name: 'Set Legendario de Asesino', items: ASSASSIN_LEGENDARY_SET }],
};
