/**
 * @fileoverview El Índice de Talentos del Guerrero (Refundado).
 * Unifica y exporta todas las habilidades pasivas de la clase Guerrero desde
 * sus pergaminos fuente, siguiendo la Ley de la Cadena de Mando.
 * v6.0: Se purga la importación circular final.
 */

import { FURIA_CONTROLADA } from './fury';
import { FURIA_CONTROLADA_PRO } from './fury_pro';
import { FURIA_CONTROLADA_MAX } from './fury_max';
import { IMPACTO_CONTUNDENTE } from './stun';
import { PIEL_DE_HIERRO } from './iron_skin';
import { PIEL_DE_HIERRO_PRO } from './iron_skin_pro';
import { PIEL_DE_HIERRO_MAX } from './iron_skin_max';
import { VETERANO_DE_BATALLA, VETERANO_DE_BATALLA_PRO, VETERANO_DE_BATALLA_MAX } from './veteran';
import { VOLUNTAD_COLOSO, VOLUNTAD_COLOSO_PRO, VOLUNTAD_COLOSO_MAX } from './colossus_will';


export const ALL_WARRIOR_PASSIVES = [
    FURIA_CONTROLADA, FURIA_CONTROLADA_PRO, FURIA_CONTROLADA_MAX,
    IMPACTO_CONTUNDENTE,
    PIEL_DE_HIERRO, PIEL_DE_HIERRO_PRO, PIEL_DE_HIERRO_MAX,
    VETERANO_DE_BATALLA, VETERANO_DE_BATALLA_PRO, VETERANO_DE_BATALLA_MAX,
    VOLUNTAD_COLOSO, VOLUNTAD_COLOSO_PRO, VOLUNTAD_COLOSO_MAX,
];
