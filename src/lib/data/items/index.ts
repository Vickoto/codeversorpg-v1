import { PIEL_LOBO, HIERBA_COMUN } from './materials';
import { POCION_CURACION_PEQUENA, POCION_MANA_PEQUENA } from './consumables';
import { NUCLEO_GOLEM, FRAGMENTO_ALMA_ACERO } from './mission';


export const ALL_MATERIALS = [PIEL_LOBO, HIERBA_COMUN];
export const ALL_CONSUMABLES = [POCION_CURACION_PEQUENA, POCION_MANA_PEQUENA];
export const ALL_MISSION_ITEMS = [NUCLEO_GOLEM, FRAGMENTO_ALMA_ACERO];

export * from './materials';
export * from './mission';
