/**
 * @fileOverview Grimorio de Lógica de Combate.
 * Contiene las fórmulas y funciones puras para los cálculos de batalla.
 * v233.0: Se imbuye al motor con el conocimiento del "Golpe Doble" y "Sentencia de Guerra".
 * Y ahora también, "Golpe Resonante".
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

    // Ley del Golpe Doble y Sentencia de Guerra
    if (habilidad.id === 'skill-novice-double-strike') {
        finalDamage *= 2;
    } else if (habilidad.id === 'skill-warrior-war-sentence') {
        if (Math.random() < 0.5) {
            finalDamage *= 3; // 50% de probabilidad
        } else {
            finalDamage *= 2; // 100% de probabilidad si falla lo anterior
        }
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
): { id: string, name: string, power: number, type: 'DoT' | 'HoT' }[] | null => {
    if (!aplicandoHabilidad.efectosSecundarios || aplicandoHabilidad.efectosSecundarios.length === 0) {
        return null;
    }
    
    const dotEffects = aplicandoHabilidad.efectosSecundarios.filter(e => e.tipo === 'DoT' || e.tipo === 'HoT');
    if (dotEffects.length === 0) return null;

    const calculatedPowers = dotEffects.map(dotEffect => {
        const effectId = dotEffect.efectoId;
        const keyMapping: Record<string, keyof Personaje['statsDerivadas']> = {
            'quemadura': 'dañoQuemaduraPorTurno',
            'congelacionProfunda': 'dañoCongelacionProfundaPorTurno',
            'electrocucion': 'dañoElectrocuciónPorTurno',
            'cuchillaViento': 'dañoCuchillaVientoPorTurno',
            'corrupcionArcana': 'dañoCorrupcionArcanaPorTurno',
            'veneno': 'dañoVenenoPorTurno',
            'sangrado': 'dañoSangradoPorTurno',
            'regeneracionNovato': 'curacionRegeneracionNovatoPorTurno',
        };

        const statKey = keyMapping[effectId];
        if (!statKey || !(statKey in personaje.statsDerivadas)) {
             return {
                id: effectId,
                name: effectId.charAt(0).toUpperCase() + effectId.slice(1).replace(/([A-Z])/g, ' $1'),
                power: 0,
                type: dotEffect.tipo
            };
        }

        const power = personaje.statsDerivadas[statKey] as number || 0;

        return {
            id: effectId,
            name: effectId.charAt(0).toUpperCase() + effectId.slice(1).replace(/([A-Z])/g, ' $1'),
            power: Math.floor(power),
            type: dotEffect.tipo
        };
    }).filter(item => item !== null);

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
