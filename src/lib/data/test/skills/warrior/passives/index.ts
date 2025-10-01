/**
 * @fileoverview El Índice de Talentos del Guerrero.
 * Unifica y exporta todas las habilidades pasivas de la clase Guerrero.
 * v3.0: Se eliminan importaciones duplicadas tras la restructuración.
 */

import { FURIA_CONTROLADA } from './fury';
import { IMPACTO_CONTUNDENTE } from './stun';
import { PIEL_DE_HIERRO } from './iron_skin';
import { VETERANO_DE_BATALLA } from './veteran_of_battle';
import { VOLUNTAD_COLOSO } from './colossus_will';

export const ALL_WARRIOR_PASSIVES = [
    FURIA_CONTROLADA,
    IMPACTO_CONTUNDENTE,
    PIEL_DE_HIERRO,
    VETERANO_DE_BATALLA,
    VOLUNTAD_COLOSO,
];

export {
    FURIA_CONTROLADA,
    IMPACTO_CONTUNDENTE,
    PIEL_DE_HIERRO,
    VETERANO_DE_BATALLA,
    VOLUNTAD_COLOSO,
}
