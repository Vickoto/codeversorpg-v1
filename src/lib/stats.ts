/**
 * @fileOverview Contiene funciones puras para calcular las estadísticas del personaje.
 * ADVERTENCIA: Este archivo ahora es agnóstico a la fuente de datos.
 */

import type { Personaje, EquipmentItem, RecalculatedStats, EquipmentBonuses, Habilidad, HabilidadAprendida } from './types';

export const recalculateStats = (personaje: Personaje, skillsMap?: Record<string, Habilidad>): RecalculatedStats => {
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

    const newStatsDerivadas = { ...(newPersonaje.statsDerivadas || {}),
        bonoDañoFisicoPorcentual: 0,
        bonoDañoMagicoPorcentual: 0,
        bonoCuracionPorcentual: 0,
        reduccionCostoManaPorcentual: 0,
        reduccionCostoEnergiaPorcentual: 0,
        aumentoHpPorcentual: 0,
        aumentoManaPorcentual: 0,
        aumentoEnergiaPorcentual: 0,
     } as Personaje['statsDerivadas'];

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
    
    if (skillsMap && newPersonaje.habilidadesPasivasEquipadas && Array.isArray(newPersonaje.habilidadesPasivasEquipadas)) {
        newPersonaje.habilidadesPasivasEquipadas.forEach((passive: HabilidadAprendida) => {
            const skillDef = skillsMap[passive.habilidadId];
            if (!skillDef || skillDef.tipo !== 'Pasiva') return;
    
            const masterIndex = passive.nivelMaestria - 1;
            const skillValueRaw = skillDef.maestria.efectosPorNivel.valor?.[masterIndex];
            
            // Ignorar los que no tienen valor definido para el nivel actual
            if(skillValueRaw === undefined) return;
            
            const skillValueNum = typeof skillValueRaw === 'string' ? parseFloat(skillValueRaw.replace('%','')) : skillValueRaw as number;

            if (typeof skillValueNum !== 'number' || isNaN(skillValueNum)) return;
            
            if (skillDef.nombre.includes('Afinidad Elemental')) newStatsDerivadas.bonoDañoMagicoPorcentual += skillValueNum;
            else if (skillDef.nombre.includes('Voluntad Divina')) newStatsDerivadas.bonoCuracionPorcentual += skillValueNum;
            // Aquí se añadirían más 'else if' para otros tipos de pasivas porcentuales

            if(skillDef.escalaCon) {
                skillDef.escalaCon.forEach(escala => {
                    const attrKey = escala.atributo as keyof EquipmentBonuses;
                    if (bonuses.hasOwnProperty(attrKey)) {
                         if (typeof (bonuses as any)[attrKey] === 'number') {
                           (bonuses as any)[attrKey] += skillValueNum;
                        }
                    }
                });
            }
        });
    }

    const totalAtributos: { [key: string]: number } = {};
    for (const key in newPersonaje.atributos) {
        const attrKey = key as keyof Personaje['atributos'];
        totalAtributos[attrKey] = (newPersonaje.atributos[attrKey] || 0) + (bonuses[attrKey] || 0);
    }

    const level = newPersonaje.nivel > 1 ? newPersonaje.nivel - 1 : 0;
    const levelBonusHp = level * 10;
    let levelBonusMana = 0;
    let levelBonusEnergia = 0;
    let levelBonusDefensaFisica = 0;
    let levelBonusDefensaMagica = 0;

    const magicClasses = ['Mago', 'Sacerdote'];
    const physicalClasses = ['Guerrero', 'Asesino', 'Guardabosques'];

    if (magicClasses.includes(newPersonaje.clase)) {
        levelBonusMana = level * 5;
        levelBonusDefensaFisica = Math.floor(level * 0.75);
    } else if (physicalClasses.includes(newPersonaje.clase)) {
        levelBonusEnergia = level * 7;
        levelBonusDefensaMagica = Math.floor(level * 0.75);
    } else if (newPersonaje.clase === 'Novato') {
        levelBonusDefensaFisica = Math.floor(level * 0.5);
        levelBonusDefensaMagica = Math.floor(level * 0.5);
    }

    newStatsDerivadas.hpMax = 80 + (totalAtributos.vitalidad * 10) + levelBonusHp;
    newStatsDerivadas.manaMax = 40 + (totalAtributos.inteligencia * 5) + levelBonusMana;
    newStatsDerivadas.energiaMax = 90 + (totalAtributos.constitucion * 10) + levelBonusEnergia;

    if (!newPersonaje.statsDerivadas?.hpActual || newPersonaje.statsDerivadas.hpActual > newStatsDerivadas.hpMax) {
        newStatsDerivadas.hpActual = newStatsDerivadas.hpMax;
    }
    if (!newPersonaje.statsDerivadas?.manaActual || newPersonaje.statsDerivadas.manaActual > newStatsDerivadas.manaMax) {
        newStatsDerivadas.manaActual = newStatsDerivadas.manaMax;
    }
     if (!newPersonaje.statsDerivadas?.energiaActual || newPersonaje.statsDerivadas.energiaActual > newStatsDerivadas.energiaMax) {
        newStatsDerivadas.energiaActual = newStatsDerivadas.energiaMax;
    }

    const baseDamageFromStr = Math.floor(totalAtributos.fuerza * 1.5);
    const baseDamageFromInt = Math.floor(totalAtributos.inteligencia * 1.5);

    newStatsDerivadas.ataqueFisicoMin = 5 + baseDamageFromStr + bonuses.dañoMin;
    newStatsDerivadas.ataqueFisicoMax = 8 + baseDamageFromStr + bonuses.dañoMax;
    newStatsDerivadas.ataqueMagicoMin = 5 + baseDamageFromInt + bonuses.dañoMin;
    newStatsDerivadas.ataqueMagicoMax = 8 + baseDamageFromInt + bonuses.dañoMax;
    
    newStatsDerivadas.defensaFisica = Math.floor(totalAtributos.constitucion * 0.5) + bonuses.defensaFisica + levelBonusDefensaFisica;
    newStatsDerivadas.defensaMagica = Math.floor(totalAtributos.inteligencia * 0.5) + levelBonusDefensaMagica;

    newStatsDerivadas.precision = 90 + Math.floor(totalAtributos.destreza * 0.5) + Math.floor(level * 0.1);
    newStatsDerivadas.evasion = 5 + Math.floor(totalAtributos.agilidad * 0.25) + Math.floor(level * 0.1);
    newStatsDerivadas.probCritico = 5 + Math.floor(totalAtributos.destreza * 0.3) + Math.floor(totalAtributos.suerte * 0.1) + Math.floor(level * 0.05);
    newStatsDerivadas.dañoCritico = 150 + Math.floor(totalAtributos.destreza * 0.5);

    newStatsDerivadas.velocidadAtaque = 1.0 + (totalAtributos.agilidad / 100);
    newStatsDerivadas.pasos = 1 + Math.floor(totalAtributos.agilidad / 15);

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
