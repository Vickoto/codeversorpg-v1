/**
 * @fileOverview Grimorio de Prueba del Guerrero (Re-Fundado v912.0 - La Senda del Novato).
 * Este archivo ahora contiene la progresión de habilidad completa para el Novato,
 * definiendo la elección entre habilidad activa y pasiva en cada nivel del 1 al 10.
 */

import type { Habilidad } from '@/lib/types';
import { FURIA_DEL_GUERRERO } from './warrior/furia_del_guerrero';
import { CORAZON_DE_LEON } from './warrior/lionheart';
import { CORTE_PODEROSO_BASE } from './warrior/base/power_cleave';
import { GOLPE_DE_ESCUDO_BASE } from './warrior/base/shield_bash';
import { FURIA_PORCENTUAL } from './warrior/passives/fury_percent';
import {
    GOLPE_DEBIL, INSTINTO_DEFENSIVO,
    ESTOCADA_RAPIDA, REFLEJOS_PRINCIPIANTE,
    GOLPE_FUERTE, RESISTENCIA_BASICA,
    CORTE_DIAGONAL, PIEL_DURA,
    GOLPE_CONCENTRADO, SUERTE_INOCENTE,
    EMPALAMIENTO, CURIOSIDAD_MAGICA,
    GOLPE_DOBLE, ENDURECIDO,
    PATADA_ROMPE_GUARDIA, EQUILIBRIO,
    TAJO_GIRATORIO, INSTINTO_COMBATE,
    FIN_DEL_PROLOGO, DESTINO
} from '@/lib/data/skills/novice';

// --- LISTA DE HABILIDADES ACTIVAS ---
export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = [
    FURIA_DEL_GUERRERO,
    CORAZON_DE_LEON,
    CORTE_PODEROSO_BASE,
    GOLPE_DE_ESCUDO_BASE,
    FURIA_PORCENTUAL,
].filter(Boolean);


// --- ELECCIONES DE HABILIDAD ---
export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [CORTE_PODEROSO_BASE, CORAZON_DE_LEON],
    2: [GOLPE_DE_ESCUDO_BASE, FURIA_PORCENTUAL],
    // El resto de niveles del Guerrero están pendientes de diseño.
};

// --- ELECCIONES DE HABILIDAD DEL NOVATO ---
// Se añaden aquí para centralizar la configuración de la Academia de Habilidades en modo prueba.
export const NOVICE_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [GOLPE_DEBIL, INSTINTO_DEFENSIVO],
    2: [ESTOCADA_RAPIDA, REFLEJOS_PRINCIPIANTE],
    3: [GOLPE_FUERTE, RESISTENCIA_BASICA],
    4: [CORTE_DIAGONAL, PIEL_DURA],
    5: [GOLPE_CONCENTRADO, SUERTE_INOCENTE],
    6: [EMPALAMIENTO, CURIOSIDAD_MAGICA],
    7: [GOLPE_DOBLE, ENDURECIDO],
    8: [PATADA_ROMPE_GUARDIA, EQUILIBRIO],
    9: [TAJO_GIRATORIO, INSTINTO_COMBATE],
    10: [FIN_DEL_PROLOGO, DESTINO],
};
