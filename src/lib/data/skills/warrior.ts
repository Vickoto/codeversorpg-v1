/**
 * @fileOverview Grimorio de Habilidades del Guerrero (Refundado v252.0 - Sinergia Manifiesta).
 * Construido sobre un lienzo en blanco para implementar la nueva arquitectura de sinergia entre
 * habilidades activas y talentos pasivos.
 */

import type { Habilidad } from '@/lib/types';
import { BONO_FUERZA_PASIVA } from '@/lib/data/skills/shared/passives';

// --- Habilidades de Nivel de Job 1 ---
export const CORTE_PODEROSO: Habilidad = {
    id: 'skill-warrior-power-cleave',
    nombre: 'Corte Poderoso',
    descripcion: 'Un ataque brutal que consume mucha energía pero inflige daño masivo a un solo objetivo.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 1,
    costeEnergia: 20,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.5 }],
    maestria: {
        costeMejora: [1, 2, 2, 3, 4, 4, 5, 5, 6, 7],
        efectosPorNivel: { valor: [40, 50, 65, 80, 100, 125, 150, 180, 215, 250] },
    },
};

export const FURIA_CONTROLADA: Habilidad = {
    id: 'skill-warrior-controlled-fury',
    nombre: 'Furia Controlada',
    descripcion: 'Un talento pasivo que canaliza tu ira interior, aumentando permanentemente tu atributo de Fuerza.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 2, // Se aprende en nivel par
    bono: BONO_FUERZA_PASIVA,
    maestria: {
        costeMejora: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5],
        efectosPorNivel: { valor: BONO_FUERZA_PASIVA.valorPorNivel },
    },
};


export const ALL_WARRIOR_SKILLS: Habilidad[] = [CORTE_PODEROSO, FURIA_CONTROLADA];

export const WARRIOR_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [CORTE_PODEROSO],
    2: [FURIA_CONTROLADA],
};
