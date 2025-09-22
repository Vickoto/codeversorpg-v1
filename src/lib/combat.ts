/**
 * @fileOverview Grimorio de Lógica de Combate.
 * Contiene las fórmulas y funciones puras para los cálculos de batalla.
 */

import type { Personaje, Habilidad, HabilidadAprendida } from './types';


/**
 * Calcula el daño o poder final de una habilidad basándose en los atributos del personaje.
 * @param personaje El objeto del personaje que usa la habilidad.
 * @param habilidad La definición de la habilidad.
 * @param learnedInfo La información de la habilidad aprendida (nivel de maestria).
 * @param totalAttributes Los atributos totales del personaje (base + asignado + equipo + pasivas).
 * @param skillsMap El mapa de todas las habilidades disponibles para buscar la definición.
 * @returns Un objeto con el daño/poder mínimo y máximo.
 */
export const calculateSkillDamage = (
    personaje: Personaje,
    habilidad: Habilidad,
    learnedInfo: HabilidadAprendida | undefined,
    totalAttributes: Record<keyof Personaje['atributos'], number>
): { min: number; max: number } => {
    const maestriaLevel = learnedInfo ? learnedInfo.nivelMaestria : 1;
    let baseDamage = 0;

    // Obtener el daño base del nivel de maestría actual
    if (habilidad.maestria.efectosPorNivel.valor && habilidad.maestria.efectosPorNivel.valor.length >= maestriaLevel) {
        const damageValue = habilidad.maestria.efectosPorNivel.valor[maestriaLevel - 1];
        if (typeof damageValue === 'number') {
            baseDamage = damageValue;
        } else if (typeof damageValue === 'string') {
            baseDamage = parseInt(damageValue.replace('%', ''), 10) || 0;
        }
    }

    let attributeBonus = 0;
    const finalAttributes = totalAttributes || personaje.atributos;

    // Nuevo motor de escalado dinámico
    if (habilidad.escalaCon) {
        habilidad.escalaCon.forEach(escala => {
            const { atributo, modificador } = escala;
            let totalAtributo = 0;
            
            if (atributo in finalAttributes) {
                const attrKey = atributo as keyof Personaje['atributos'];
                totalAtributo = finalAttributes[attrKey] || 0;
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
