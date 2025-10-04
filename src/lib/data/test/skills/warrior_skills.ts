/**
 * @fileOverview Grimorio de Prueba del Guerrero (Re-Fundado v904.0 - El Corazón Despierto).
 * Se integra la habilidad funcional 'Corazón de León'.
 */

import type { Habilidad } from '@/lib/types';
import { FURIA_DEL_GUERRERO } from './warrior/furia_del_guerrero';
import { CORAZON_DE_LEON } from './warrior/lionheart';

// --- LISTA DE HABILIDADES ACTIVAS ---
export const ALL_WARRIOR_SKILLS_TEST: Habilidad[] = [
    FURIA_DEL_GUERRERO,
    CORAZON_DE_LEON,
].filter(Boolean);


// --- ELECCIONES DE HABILIDAD ---
export const WARRIOR_SKILL_CHOICES_TEST: Record<number, Habilidad[]> = {
    1: [
        { id: 'placeholder-active-warrior-1', nombre: 'Habilidad Activa (WIP)', descripcion: 'Una habilidad activa para el Guerrero será forjada aquí.', tipo: 'Daño Físico', objetivo: 'Enemigo', clase: 'Guerrero', nivelRequerido: 1, maestria: { costeMejora: [], efectosPorNivel: { valor: []} } },
        CORAZON_DE_LEON
    ],
    2: [],
    3: [],
    4: [],
    5: [],
    6: [],
    7: [],
    8: [],
    9: [],
    10: [FURIA_DEL_GUERRERO], // 'Furia del Guerrero' es la Ultimate Pasiva de nivel 10
    11: [],
    12: [],
    13: [],
    14: [],
    15: [],
    16: [],
    17: [],
    18: [],
    19: [],
    20: [],
};
