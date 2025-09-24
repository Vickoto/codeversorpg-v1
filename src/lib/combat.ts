/**
 * @fileOverview Grimorio de Lógica de Combate.
 * Contiene las fórmulas y funciones puras para los cálculos de batalla.
 * AHORA implementa la ley de "Esencia Manifiesta": el poder de los DoTs escala
 * con su habilidad pasiva correspondiente, o un valor por defecto si no se ha aprendido.
 */

import type { Personaje, Habilidad, HabilidadAprendida } from './types';
import { ALL_SKILLS_MAP } from './data/test/skills';


/**
 * Calcula el daño o poder final de una habilidad basándose en los atributos del personaje.
 * @param personaje El objeto del personaje que usa la habilidad.
 * @param habilidad La definición de la habilidad.
 * @param learnedInfo La información de la habilidad aprendida (nivel de maestria).
 * @param totalAttributes Los atributos totales del personaje (base + asignado + equipo + pasivas).
 * @returns El poder final de la habilidad.
 */
export const calculateSkillDamage = (
    personaje: Personaje,
    habilidad: Habilidad,
    learnedInfo: HabilidadAprendida | undefined,
    totalAttributes: Record<keyof Personaje['atributos'], number>
): number => {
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

    let finalEscalaCon = habilidad.escalaCon;

    // Lógica especial para el Ataque Básico Universal
    if (habilidad.id === 'skill-novice-first-steps') {
        switch (personaje.clase) {
            case 'Mago':
            case 'Sacerdote':
                finalEscalaCon = [{ atributo: 'inteligencia', modificador: 0.5 }];
                break;
            case 'Asesino':
            case 'Guardabosques':
                finalEscalaCon = [{ atributo: 'agilidad', modificador: 0.6 }];
                break;
            case 'Guerrero':
            default:
                finalEscalaCon = [{ atributo: 'fuerza', modificador: 0.8 }];
                break;
        }
    }
    
    if (finalEscalaCon) {
        finalEscalaCon.forEach(escala => {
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

    let finalDamage = baseDamage + attributeBonus;

    // Aplicar bonos porcentuales de pasivas
    if (habilidad.tipo === 'Daño Mágico' || habilidad.tipo === 'Ultimate') {
      const bonoMagico = personaje.statsDerivadas.bonoDañoMagicoPorcentual || 0;
      finalDamage *= (1 + bonoMagico / 100);
    } else if (habilidad.tipo === 'Daño Físico') {
      const bonoFisico = personaje.statsDerivadas.bonoDañoFisicoPorcentual || 0;
      finalDamage *= (1 + bonoFisico / 100);
    } else if (habilidad.tipo === 'Curación') {
      const bonoCuracion = personaje.statsDerivadas.bonoCuracionPorcentual || 0;
      finalDamage *= (1 + bonoCuracion / 100);
    }

    return Math.floor(finalDamage);
};


/**
 * Calcula el poder de un efecto de estado sobre el tiempo (DoT/HoT)
 * siguiendo la Ley de la "Esencia Manifiesta".
 * @param personaje El objeto del personaje que usa la habilidad.
 * @param aplicandoHabilidad La habilidad que aplica el efecto.
 * @returns Un array de objetos con el poder de cada DoT/HoT, o null.
 */
export const calculateDotHocPower = (
    personaje: Personaje, 
    aplicandoHabilidad: Habilidad
): { id: string, name: string, power: number }[] | null => {
    if (!aplicandoHabilidad.efectosSecundarios || aplicandoHabilidad.efectosSecundarios.length === 0) {
        return null;
    }
    
    const dotEffects = aplicandoHabilidad.efectosSecundarios.filter(e => e.tipo === 'DoT' || e.tipo === 'HoT');
    if (dotEffects.length === 0) return null;

    const calculatedPowers = dotEffects.map(dotEffect => {
        const essenceSkillIdMap: Record<string, string> = {
            'quemadura': 'skill-mage-burn-essence',
            'congelacionProfunda': 'skill-mage-deep-freeze-essence',
            'electrocucion': 'skill-mage-electrocution-essence',
            'cuchillaViento': 'skill-mage-wind-blade-essence',
            'corrupcionArcana': 'skill-mage-arcane-corruption-essence',
            'veneno': 'skill-assassin-poison-mastery',
            'sangrado': 'skill-warrior-bleed-essence',
        };

        const effectId = dotEffect.efectoId;
        const essenceSkillId = essenceSkillIdMap[effectId];
        if (!essenceSkillId) return null;

        const essenceSkillDef = ALL_SKILLS_MAP[essenceSkillId];
        if (!essenceSkillDef) return null;

        const learnedEssence = personaje.habilidadesAprendidas.find(h => h.habilidadId === essenceSkillId);
        const masteryLevel = learnedEssence ? learnedEssence.nivelMaestria : 0;
        
        let basePower = 0;
        if (masteryLevel > 0) {
            const powerValue = essenceSkillDef.maestria.efectosPorNivel.valor?.[masteryLevel - 1];
            basePower = typeof powerValue === 'number' ? powerValue : parseInt(String(powerValue).replace('%', '')) || 0;
        } else {
            const defaultPowerValue = essenceSkillDef.maestria.efectosPorNivel.valor?.[0]
            basePower = typeof defaultPowerValue === 'number' ? defaultPowerValue : 5;
        }

        const { ataqueMagicoMin, ataqueMagicoMax, ataqueFisicoMin, ataqueFisicoMax } = personaje.statsDerivadas;
        let poderDeAtaque = 0;
        let modificador = 0.2;

        const effectConfigs: Record<string, { powerSource: 'magic' | 'physical', mod: number }> = {
            'quemadura': { powerSource: 'magic', mod: 0.25 },
            'sangrado': { powerSource: 'physical', mod: 0.3 },
            'congelacionProfunda': { powerSource: 'magic', mod: 0.15 },
            'electrocucion': { powerSource: 'magic', mod: 0.2 },
            'cuchillaViento': { powerSource: 'magic', mod: 0.22 },
            'corrupcionArcana': { powerSource: 'magic', mod: 0.3 },
        };
        
        const config = effectConfigs[effectId];
        if (config) {
            poderDeAtaque = config.powerSource === 'magic' 
                ? (ataqueMagicoMin + ataqueMagicoMax) / 2
                : (ataqueFisicoMin + ataqueFisicoMax) / 2;
            modificador = config.mod;
        }

        const poderTotal = basePower + (poderDeAtaque * modificador);

        return {
            id: effectId,
            name: effectId.charAt(0).toUpperCase() + effectId.slice(1).replace(/([A-Z])/g, ' $1'),
            power: Math.floor(poderTotal)
        };
    }).filter((item): item is { id: string, name: string, power: number } => item !== null);

    return calculatedPowers.length > 0 ? calculatedPowers : null;
};


export const getResourceGain = (
    personaje: Personaje,
    habilidad: Habilidad
): { type: 'hp' | 'mana' | 'energia', amount: number } | undefined => {
    if (habilidad.id === 'skill-novice-first-steps') {
        const magicClasses = ['Mago', 'Sacerdote'];
        const physicalClasses = ['Guerrero', 'Asesino', 'Guardabosques'];

        if (personaje.clase === 'Novato') {
            return { type: 'hp', amount: Math.ceil(personaje.statsDerivadas.hpMax * 0.03) };
        } else if (magicClasses.includes(personaje.clase)) {
            return { type: 'mana', amount: Math.ceil(personaje.statsDerivadas.manaMax * 0.05) };
        } else if (physicalClasses.includes(personaje.clase)) {
            return { type: 'energia', amount: Math.ceil(personaje.statsDerivadas.energiaMax * 0.07) };
        }
    }
    return undefined;
};
