/**
 * @fileOverview Grimorio de Lógica de Combate.
 * Contiene las fórmulas y funciones puras para los cálculos de batalla.
 */

import type { Personaje, Habilidad, HabilidadAprendida, EquipmentBonuses } from './types';

const PHYSICAL_MODIFIER = 0.5;
const MAGICAL_MODIFIER = 0.5;

/**
 * Calcula el daño final de una habilidad basándose en los atributos del personaje.
 * @param personaje El objeto del personaje que usa la habilidad.
 * @param habilidad La definición de la habilidad.
 * @param learnedInfo La información de la habilidad aprendida (nivel de maestría).
 * @param equipmentBonuses Las bonificaciones de atributos provenientes del equipo.
 * @returns Un objeto con el daño mínimo y máximo.
 */
export const calculateSkillDamage = (
    personaje: Personaje,
    habilidad: Habilidad,
    learnedInfo?: HabilidadAprendida,
    equipmentBonuses?: EquipmentBonuses
): { min: number; max: number } => {
    const maestriaLevel = learnedInfo ? learnedInfo.nivelMaestria : 1;
    let baseDamage = 0;

    // Obtener el daño base del nivel de maestría actual
    if (habilidad.maestria.efectosPorNivel.valor && habilidad.maestria.efectosPorNivel.valor.length >= maestriaLevel) {
        const damageValue = habilidad.maestria.efectosPorNivel.valor[maestriaLevel - 1];
        if (typeof damageValue === 'number') {
            baseDamage = damageValue;
        }
    }

    let attributeBonus = 0;

    if (habilidad.tipo === 'Daño Físico') {
        const totalStrength = personaje.atributos.fuerza + (equipmentBonuses?.fuerza || 0);
        attributeBonus = Math.floor(totalStrength * PHYSICAL_MODIFIER);
    } else if (habilidad.tipo === 'Daño Mágico') {
        const totalIntelligence = personaje.atributos.inteligencia + (equipmentBonuses?.inteligencia || 0);
        attributeBonus = Math.floor(totalIntelligence * MAGICAL_MODIFIER);
    }

    const finalDamage = baseDamage + attributeBonus;

    // Por ahora, asumimos que el daño es un valor fijo, no un rango.
    return { min: finalDamage, max: finalDamage };
};
