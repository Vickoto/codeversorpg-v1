/**
 * @fileOverview Grimorio de Lógica de Combate.
 * Contiene las fórmulas y funciones puras para los cálculos de batalla.
 * AHORA, el poder de los DoTs escala con el Ataque Mágico/Físico, no con atributos brutos.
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
    if (habilidad.tipo === 'Daño Mágico') {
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
 * Calcula el poder de un efecto de estado sobre el tiempo (DoT/HoT).
 * @param personaje El objeto del personaje que usa la habilidad.
 * @param aplicandoHabilidad La habilidad que aplica el efecto.
 * @returns El daño o curación por turno del efecto, o null si no hay efecto.
 */
export const calculateDotHocPower = (personaje: Personaje, aplicandoHabilidad: Habilidad, aplicandoLearnedInfo: HabilidadAprendida): number | null => {
    if (!aplicandoHabilidad.efectoSecundario || (aplicandoHabilidad.efectoSecundario.tipo !== 'DoT' && aplicandoHabilidad.efectoSecundario.tipo !== 'HoT')) {
        return null;
    }

    const essenceSkillIdMap: Record<string, string> = {
        'quemadura': 'skill-mage-burn',
        // ... otros mapeos para veneno, sangrado, etc.
    };

    const effectId = aplicandoHabilidad.efectoSecundario.efectoId;
    const essenceSkillId = essenceSkillIdMap[effectId];
    if (!essenceSkillId) return null;

    const essenceSkill = ALL_SKILLS_MAP[essenceSkillId];
    if (!essenceSkill) return null;

    const essenceLearnedInfo = personaje.habilidadesAprendidas.find(h => h.habilidadId === essenceSkillId);
    
    const effectiveMasteryLevel = Math.max(
        aplicandoLearnedInfo?.nivelMaestria || 1, 
        essenceLearnedInfo?.nivelMaestria || 1
    );

    const basePowerRaw = essenceSkill.maestria.efectosPorNivel.valor?.[effectiveMasteryLevel - 1];
    const basePower = typeof basePowerRaw === 'number' ? basePowerRaw : 0;

    const { ataqueMagicoMin, ataqueMagicoMax, ataqueFisicoMin, ataqueFisicoMax } = personaje.statsDerivadas;

    let poderDeAtaque = 0;
    let modificador = 0.2; // Modificador por defecto

    if (aplicandoHabilidad.tipo === 'Daño Mágico' || aplicandoHabilidad.tipo === 'Curación' || aplicandoHabilidad.efectoSecundario.tipo === 'HoT') {
        poderDeAtaque = (ataqueMagicoMin + ataqueMagicoMax) / 2;
    } else if (aplicandoHabilidad.tipo === 'Daño Físico') {
        poderDeAtaque = (ataqueFisicoMin + ataqueFisicoMax) / 2;
    }

    if (essenceSkill.efectoSecundario?.escalaCon && essenceSkill.efectoSecundario.escalaCon.length > 0) {
        modificador = essenceSkill.efectoSecundario.escalaCon[0].modificador;
    }

    const poderTotal = basePower + (poderDeAtaque * modificador);

    return Math.floor(poderTotal);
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
