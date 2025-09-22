/**
 * @fileOverview Contiene funciones puras para calcular las estadísticas del personaje.
 * ADVERTENCIA: Este archivo ahora lee desde los datos de prueba de habilidades.
 */

import type { Personaje, EquipmentItem, RecalculatedStats, EquipmentBonuses, Habilidad, HabilidadAprendida } from './types';
// INICIO DE LA MODIFICACIÓN: Se cambia la fuente de datos a los archivos de prueba.
import { ALL_NOVICE_SKILLS_TEST } from './data/test/skills/novice_skills';
import { ALL_WARRIOR_SKILLS_TEST } from './data/test/skills/warrior_skills';
import { ALL_MAGE_SKILLS_TEST } from './data/test/skills/mage_skills';
import { ALL_PRIEST_SKILLS_TEST } from './data/test/skills/priest_skills';
import { ALL_RANGER_SKILLS_TEST } from './data/test/skills/ranger_skills';
import { ALL_ASSASSIN_SKILLS_TEST } from './data/test/skills/assassin_skills';

const ALL_SKILLS_MAP: Record<string, Habilidad> = [
    ...ALL_NOVICE_SKILLS_TEST, ...ALL_WARRIOR_SKILLS_TEST, ...ALL_MAGE_SKILLS_TEST, 
    ...ALL_PRIEST_SKILLS_TEST, ...ALL_RANGER_SKILLS_TEST, ...ALL_ASSASSIN_SKILLS_TEST
].reduce((acc, skill) => {
    acc[skill.id] = skill;
    return acc;
}, {} as Record<string, Habilidad>);
// FIN DE LA MODIFICACIÓN


export const recalculateStats = (personaje: Personaje): RecalculatedStats => {
    const newPersonaje = JSON.parse(JSON.stringify(personaje));

    const parseStat = (value: string | undefined): [number, number] => {
        if (!value) return [0, 0];
        const parts = value.toString().replace('+', '').split('-');
        if (parts.length === 2) {
            return [parseInt(parts[0], 10) || 0, parseInt(parts[1], 10) || 0];
        }
        const singleValue = parseInt(parts[0], 10) || 0;
        return [singleValue, singleValue];
    };
    
    const bonuses: EquipmentBonuses = {
        fuerza: 0, agilidad: 0, destreza: 0, inteligencia: 0, 
        vitalidad: 0, constitucion: 0, suerte: 0, 
        defensaFisica: 0, defensaMagica: 0,
        dañoMin: 0, dañoMax: 0,
    };

    const equipment = Object.values(newPersonaje.equipo).filter(item => item !== null) as EquipmentItem[];
    for (const item of equipment) {
        if (!item || !item.stats) continue;
        for (const [stat, value] of Object.entries(item.stats)) {
            const lowerStat = stat.toLowerCase();
            const [min, max] = parseStat(value as string);

            if (lowerStat.includes('daño')) {
                bonuses.dañoMin += min;
                bonuses.dañoMax += max;
            } else if (lowerStat.includes('fuerza') || lowerStat.includes('str')) bonuses.fuerza += min;
            else if (lowerStat.includes('agilidad') || lowerStat.includes('agi')) bonuses.agilidad += min;
            else if (lowerStat.includes('destreza') || lowerStat.includes('dex')) bonuses.destreza += min;
            else if (lowerStat.includes('inteligencia') || lowerStat.includes('int')) bonuses.inteligencia += min;
            else if (lowerStat.includes('vitalidad') || lowerStat.includes('vit')) bonuses.vitalidad += min;
            else if (lowerStat.includes('constitucion') || lowerStat.includes('con')) bonuses.constitucion += min;
            else if (lowerStat.includes('suerte') || lowerStat.includes('luk')) bonuses.suerte += min;
            else if (lowerStat.includes('defensa')) bonuses.defensaFisica += min;
        }
    }
    
    if (newPersonaje.habilidadesAprendidas && Array.isArray(newPersonaje.habilidadesAprendidas)) {
        const passiveSkills = newPersonaje.habilidadesAprendidas.filter((learned: HabilidadAprendida) => {
            const skillDef = ALL_SKILLS_MAP[learned.habilidadId];
            return skillDef && skillDef.tipo === 'Pasiva';
        });

        for (const passive of passiveSkills) {
            const skillDef = ALL_SKILLS_MAP[passive.habilidadId];
            if (!skillDef) continue;
            
            const masterIndex = passive.nivelMaestria - 1;
            if (masterIndex < 0) continue;

            if (skillDef.maestria.efectosPorNivel.valor && skillDef.maestria.efectosPorNivel.valor.length > masterIndex) {
                 const skillValueRaw = skillDef.maestria.efectosPorNivel.valor[masterIndex];
                 const skillValue = typeof skillValueRaw === 'string' ? parseInt(skillValueRaw, 10) : skillValueRaw;
                 
                 if (typeof skillValue === 'number' && !isNaN(skillValue)) {
                     if (skillDef.escalaCon && skillDef.escalaCon.length > 0) {
                          for (const escala of skillDef.escalaCon) {
                            const attrKey = escala.atributo as keyof EquipmentBonuses;
                            if (attrKey in bonuses) {
                                (bonuses as any)[attrKey] += skillValue;
                            }
                        }
                     }
                 }
            }
        }
    }

    const totalAtributos: { [key: string]: number } = {};
    for (const key in newPersonaje.atributos) {
        const attrKey = key as keyof Personaje['atributos'];
        totalAtributos[attrKey] = (newPersonaje.atributos[attrKey] || 0) + (bonuses[attrKey] || 0);
    }
    
    const newStatsDerivadas = { ...newPersonaje.statsDerivadas };

    newStatsDerivadas.hpMax = 80 + (totalAtributos.vitalidad * 10);
    newStatsDerivadas.hpActual = newStatsDerivadas.hpMax;

    newStatsDerivadas.manaMax = 40 + (totalAtributos.inteligencia * 5);
    newStatsDerivadas.energiaMax = 90 + (totalAtributos.constitucion * 10);

    const baseDamageFromStr = Math.floor(totalAtributos.fuerza * 1.5);
    const baseDamageFromInt = Math.floor(totalAtributos.inteligencia * 1.5);

    newStatsDerivadas.ataqueFisicoMin = 5 + baseDamageFromStr + bonuses.dañoMin;
    newStatsDerivadas.ataqueFisicoMax = 8 + baseDamageFromStr + bonuses.dañoMax;
    newStatsDerivadas.ataqueMagicoMin = 5 + baseDamageFromInt + bonuses.dañoMin;
    newStatsDerivadas.ataqueMagicoMax = 8 + baseDamageFromInt + bonuses.dañoMax;
    
    newStatsDerivadas.defensaFisica = Math.floor(totalAtributos.constitucion * 0.5) + bonuses.defensaFisica;
    newStatsDerivadas.defensaMagica = Math.floor(totalAtributos.inteligencia * 0.5);

    newStatsDerivadas.precision = 90 + Math.floor(totalAtributos.destreza * 0.5);
    newStatsDerivadas.evasion = 5 + Math.floor(totalAtributos.agilidad * 0.25);

    newStatsDerivadas.probCritico = 5 + Math.floor(totalAtributos.destreza * 0.3) + Math.floor(totalAtributos.suerte * 0.1);
    newStatsDerivadas.dañoCritico = 150 + Math.floor(totalAtributos.destreza * 0.5);

    newStatsDerivadas.velocidadAtaque = 1.0 + (totalAtributos.agilidad / 100);
    newStatsDerivadas.pasos = 1 + Math.floor(totalAtributos.agilidad / 15);

    // Cálculo de nuevas resistencias
    newStatsDerivadas.resistenciaVeneno = Math.floor(totalAtributos.constitucion * 0.3) + Math.floor(totalAtributos.suerte * 0.1);
    newStatsDerivadas.resistenciaParalisis = Math.floor(totalAtributos.fuerza * 0.3) + Math.floor(totalAtributos.suerte * 0.1);
    newStatsDerivadas.resistenciaPetrificacion = Math.floor(totalAtributos.constitucion * 0.5);
    newStatsDerivadas.resistenciaSangrado = Math.floor(totalAtributos.vitalidad * 0.3) + Math.floor(totalAtributos.suerte * 0.1);
    newStatsDerivadas.resistenciaQuemadura = Math.floor(totalAtributos.vitalidad * 0.2) + Math.floor(totalAtributos.inteligencia * 0.1);
    newStatsDerivadas.resistenciaSilencio = Math.floor(totalAtributos.inteligencia * 0.5);
    newStatsDerivadas.resistenciaCeguera = Math.floor(totalAtributos.destreza * 0.3) + Math.floor(totalAtributos.suerte * 0.1);
    newStatsDerivadas.resistenciaConfusion = Math.floor(totalAtributos.inteligencia * 0.3) + Math.floor(totalAtributos.suerte * 0.2);
    newStatsDerivadas.resistenciaSueño = Math.floor(totalAtributos.constitucion * 0.3) + Math.floor(totalAtributos.inteligencia * 0.2);
    newStatsDerivadas.resistenciaMaldicion = Math.floor(totalAtributos.suerte * 0.5);

    return { stats: newStatsDerivadas, bonuses, totalAttributes: totalAtributos };
};
