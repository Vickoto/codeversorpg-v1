/**
 * @fileOverview Unifica y exporta todos los Grimorios de Relevancia.
 */

import { NOVICE_RELEVANT_STATS } from './novice';
import { WARRIOR_RELEVANT_STATS } from './warrior';
import { MAGE_RELEVANT_STATS } from './mage';
import { PRIEST_RELEVANT_STATS } from './priest';
import { RANGER_RELEVANT_STATS } from './ranger';
import { ASSASSIN_RELEVANT_STATS } from './assassin';

export const CLASS_RELEVANT_STATS: Record<string, any> = {
    'Novato': NOVICE_RELEVANT_STATS,
    'Guerrero': WARRIOR_RELEVANT_STATS,
    'Mago': MAGE_RELEVANT_STATS,
    'Sacerdote': PRIEST_RELEVANT_STATS,
    'Guardabosques': RANGER_RELEVANT_STATS,
    'Asesino': ASSASSIN_RELEVANT_STATS,
};
