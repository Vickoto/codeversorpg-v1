/**
 * @fileOverview Grimorio de Lógica de Combate.
 * Contiene las fórmulas y funciones puras para los cálculos de batalla.
 */

import type { Personaje, Habilidad, HabilidadAprendida, EquipmentBonuses } from './types';


/**
 * Calcula el daño o poder final de una habilidad basándose en los atributos del personaje.
 * @param personaje El objeto del personaje que usa la habilidad.
 * @param habilidad La definición de la habilidad.
 * @param learnedInfo La información de la habilidad aprendida (nivel de maestría).
 * @param equipmentBonuses Las bonificaciones de atributos provenientes del equipo.
 * @returns Un objeto con el daño/poder mínimo y máximo.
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

    // Nuevo motor de escalado dinámico
    if (habilidad.escalaCon) {
        habilidad.escalaCon.forEach(escala => {
            const { atributo, modificador } = escala;
            let totalAtributo = 0;
            
            if (atributo in personaje.atributos) {
                const attrKey = atributo as keyof Personaje['atributos'];
                totalAtributo = (personaje.atributos[attrKey] || 0) + (equipmentBonuses?.[attrKey] || 0);
            } else if (atributo in personaje.statsDerivadas) {
                const attrKey = atributo as keyof Personaje['statsDerivadas'];
                totalAtributo = personaje.statsDerivadas[attrKey] as number || 0;
            }

            attributeBonus += Math.floor(totalAtributo * modificador);
        });
    }

    const finalDamage = baseDamage + attributeBonus;

    // Por ahora, asumimos que el daño es un valor fijo, no un rango.
    return { min: finalDamage, max: finalDamage };
};
