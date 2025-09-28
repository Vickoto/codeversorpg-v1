/**
 * @fileOverview Contiene funciones puras para calcular las estadísticas del personaje.
 * v170.0: Se repara la lógica de cálculo de Regeneración para que lea los datos desde la habilidad aprendida.
 * Se corrige un error de tipo que impedía el cálculo correcto del HoT.
 */

import type { Personaje, EquipmentItem, RecalculatedStats, EquipmentBonuses, Habilidad, HabilidadAprendida } from './types';
import { ALL_SKILLS_MAP } from './data/test/skills';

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

    const noviceLevelBonuses: EquipmentBonuses = {
        fuerza: 0, agilidad: 0, destreza: 0, inteligencia: 0, 
        vitalidad: 0, constitucion: 0, suerte: 0, 
        defensaFisica: 0, defensaMagica: 0,
        dañoMin: 0, dañoMax: 0,
    };

    const newStatsDerivadas = { ...(newPersonaje.statsDerivadas || {}),
        escudo: 0,
        bonoDañoFisicoPorcentual: 0,
        bonoDañoMagicoPorcentual: 0,
        bonoCuracionPorcentual: 0,
        bonoEscudoPorcentual: 0,
        reduccionCostoManaPorcentual: 0,
        reduccionCostoEnergiaPorcentual: 0,
        aumentoHpPorcentual: 0,
        aumentoManaPorcentual: 0,
        aumentoEnergiaPorcentual: 0,
        dañoQuemaduraPorTurno: 0,
        dañoVenenoPorTurno: 0,
        dañoSangradoPorTurno: 0,
        dañoCorrupcionArcanaPorTurno: 0,
        dañoMaldicionNecroticaPorTurno: 0,
        dañoCongelacionProfundaPorTurno: 0,
        dañoElectrocuciónPorTurno: 0,
        dañoDescomposicionAcidaPorTurno: 0,
        dañoPlagaDeLangostasPorTurno: 0,
        drenadoTormentoPsiquicoPorTurno: 0,
        dañoCuchillaVientoPorTurno: 0,
        dañoFamiliarArcanoPorTurno: 0,
        curacionRegeneracionPorTurno: 0,
        restauracionManaPorTurno: 0,
        restauracionEnergiaPorTurno: 0,
        escudoDeLuzPorTurno: 0,
        resistenciaAturdimiento: 0,
        probAturdimientoBono: 0,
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
    
    // *** LA LEY DEL PODER ACUMULADO ***
    const activeSkillsMap = skillsMap || ALL_SKILLS_MAP;
    if (newPersonaje.habilidadesPasivasEquipadas && Array.isArray(newPersonaje.habilidadesPasivasEquipadas)) {
        newPersonaje.habilidadesPasivasEquipadas.forEach((passive: HabilidadAprendida) => {
            const skillDef = activeSkillsMap[passive.habilidadId];
            if (!skillDef || skillDef.tipo !== 'Pasiva') return;
    
            const masterIndex = passive.nivelMaestria - 1;
            if (masterIndex < 0) return;
            
            const skillValueRaw = skillDef.maestria.efectosPorNivel.valor?.[masterIndex];
            if (skillValueRaw === undefined) return;

            const skillValueNum = typeof skillValueRaw === 'string' ? parseFloat(skillValueRaw.replace('%','')) : skillValueRaw as number;
            if (isNaN(skillValueNum)) return;
            
            // --- APLICACIÓN DIRECTA DE BONOS ---
            if (skillDef.id === 'skill-mage-ice-barrier') {
                newStatsDerivadas.escudo += skillValueNum;
            } else if (skillDef.id === 'skill-mage-glacial-fortress') {
                newStatsDerivadas.bonoEscudoPorcentual += skillValueNum;
            } else if (skillDef.id === 'skill-mage-ice-passive-1' || skillDef.id === 'skill-mage-arcane-ultimate-passive-1') { // AMBAS versiones de Conocimiento Arcano
                 newStatsDerivadas.bonoDañoMagicoPorcentual += skillValueNum;
            } else if (skillDef.id === 'skill-mage-lightning-passive-1') { // Maestría Voltaica
                 newStatsDerivadas.probAturdimientoBono += skillValueNum;
            } else if (skillDef.id === 'skill-mage-fire-passive-1') { // Esencia de Fuego
                 // Este es un bono al daño base del DoT, no un porcentaje.
            } else if (skillDef.id === 'skill-mage-wind-passive-1') { // Filo del Tifón
                 // Este es un bono al daño base del DoT, no un porcentaje.
            } else if (skillDef.id === 'skill-priest-divine-will') {
                newStatsDerivadas.bonoCuracionPorcentual += skillValueNum;
            } else if (skillDef.id === 'skill-mage-arcanist-mind') {
                newStatsDerivadas.aumentoManaPorcentual += skillValueNum;
            }
            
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

    // *** LEY DEL POTENCIAL INFINITO (NOVATO) ***
    const level = newPersonaje.nivel > 1 ? newPersonaje.nivel - 1 : 0;
    if (newPersonaje.clase === 'Novato') {
        const noviceBonus = 5 * level;
        for (const key in noviceLevelBonuses) {
            const attrKey = key as keyof Personaje['atributos'];
            if (newPersonaje.atributos.hasOwnProperty(attrKey)) {
                 (noviceLevelBonuses as any)[attrKey] += noviceBonus;
            }
        }
    }


    const totalAttributes: { [key: string]: number } = {};
    for (const key in newPersonaje.atributos) {
        const attrKey = key as keyof Personaje['atributos'];
        totalAttributes[attrKey] = (newPersonaje.atributos[attrKey] || 0) + (bonuses[attrKey] || 0) + (noviceLevelBonuses[attrKey] || 0);
    }

    if (newStatsDerivadas.bonoEscudoPorcentual > 0) {
        newStatsDerivadas.escudo *= (1 + newStatsDerivadas.bonoEscudoPorcentual / 100);
    }
    newStatsDerivadas.escudo = Math.floor(newStatsDerivadas.escudo);

    
    const levelBonusHp = (newPersonaje.clase === 'Novato') ? level * 20 : level * 10;
    let levelBonusMana = 0;
    let levelBonusEnergia = 0;
    
    let levelBonusDefensaFisica = Math.floor(level * 0.2);
    let levelBonusDefensaMagica = Math.floor(level * 0.2);

    let levelBonusPrecision = Math.floor(level * 0.05);
    let levelBonusEvasion = Math.floor(level * 0.05);
    let levelBonusProbCritico = Math.floor(level * 0.02);


    const magicClasses = ['Mago', 'Sacerdote'];
    const physicalClasses = ['Guerrero', 'Asesino', 'Guardabosques'];

    if (magicClasses.includes(newPersonaje.clase)) {
        levelBonusMana = level * 5;
        levelBonusDefensaFisica += Math.floor(level * 0.8);
        levelBonusPrecision += Math.floor(level * 0.15);
    } else if (physicalClasses.includes(newPersonaje.clase)) {
        levelBonusEnergia = level * 7;
        levelBonusDefensaMagica += Math.floor(level * 0.8);
        
        if(newPersonaje.clase === 'Guerrero') {
            levelBonusEvasion += Math.floor(level * 0.15);
        }
        if (newPersonaje.clase === 'Asesino' || newPersonaje.clase === 'Guardabosques') {
             levelBonusProbCritico += Math.floor(level * 0.05);
        }

    } else if (newPersonaje.clase === 'Novato') {
        levelBonusDefensaFisica += Math.floor(level * 0.5);
        levelBonusDefensaMagica += Math.floor(level * 0.5);
        levelBonusPrecision += Math.floor(level * 0.1);
        levelBonusEvasion += Math.floor(level * 0.1);
        levelBonusProbCritico += Math.floor(level * 0.05);
    }
    
    let baseHp = 80 + (totalAttributes.vitalidad * 10) + levelBonusHp;
    newStatsDerivadas.hpMax = Math.floor(baseHp * (1 + newStatsDerivadas.aumentoHpPorcentual / 100));
    
    let baseMana = 40 + (totalAttributes.inteligencia * 5) + levelBonusMana;
    newStatsDerivadas.manaMax = Math.floor(baseMana + newStatsDerivadas.aumentoManaPorcentual);

    let baseEnergia = 90 + (totalAttributes.constitucion * 10) + levelBonusEnergia;
    newStatsDerivadas.energiaMax = Math.floor(baseEnergia * (1 + newStatsDerivadas.aumentoEnergiaPorcentual / 100));


    if (!newPersonaje.statsDerivadas?.hpActual || newPersonaje.statsDerivadas.hpActual > newStatsDerivadas.hpMax) {
        newStatsDerivadas.hpActual = newStatsDerivadas.hpMax;
    }
    if (!newPersonaje.statsDerivadas?.manaActual || newPersonaje.statsDerivadas.manaActual > newStatsDerivadas.manaMax) {
        newStatsDerivadas.manaActual = newStatsDerivadas.manaMax;
    }
     if (!newPersonaje.statsDerivadas?.energiaActual || newPersonaje.statsDerivadas.energiaActual > newStatsDerivadas.energiaMax) {
        newStatsDerivadas.energiaActual = newStatsDerivadas.energiaMax;
    }

    const baseDamageFromStr = Math.floor(totalAttributes.fuerza * 1.5);
    const baseDamageFromInt = Math.floor(totalAttributes.inteligencia * 1.5);

    newStatsDerivadas.ataqueFisicoMin = 5 + baseDamageFromStr + bonuses.dañoMin;
    newStatsDerivadas.ataqueFisicoMax = 8 + baseDamageFromStr + bonuses.dañoMax;
    newStatsDerivadas.ataqueMagicoMin = 5 + baseDamageFromInt + bonuses.dañoMin;
    newStatsDerivadas.ataqueMagicoMax = 8 + baseDamageFromInt + bonuses.dañoMax;
    
    newStatsDerivadas.defensaFisica = Math.floor(totalAttributes.constitucion * 0.5) + bonuses.defensaFisica + levelBonusDefensaFisica;
    newStatsDerivadas.defensaMagica = Math.floor(totalAttributes.inteligencia * 0.5) + levelBonusDefensaMagica;

    newStatsDerivadas.precision = 90 + Math.floor(totalAttributes.destreza * 0.5) + levelBonusPrecision;
    newStatsDerivadas.evasion = 5 + Math.floor(totalAttributes.agilidad * 0.25) + levelBonusEvasion;
    newStatsDerivadas.probCritico = 5 + Math.floor(totalAttributes.destreza * 0.3) + Math.floor(totalAttributes.suerte * 0.1) + levelBonusProbCritico;
    newStatsDerivadas.dañoCritico = 150 + Math.floor(totalAttributes.destreza * 0.5);

    newStatsDerivadas.velocidadAtaque = 1.0 + (totalAttributes.agilidad / 100);
    newStatsDerivadas.pasos = 1 + Math.floor(totalAttributes.agilidad / 15);

    const bonoMagicoPct = 1 + (newStatsDerivadas.bonoDañoMagicoPorcentual / 100);
    const bonoFisicoPct = 1 + (newStatsDerivadas.bonoDañoFisicoPorcentual / 100);
    const bonoCuracionPct = 1 + (newStatsDerivadas.bonoCuracionPorcentual / 100);

    let bonoQuemadura = 0;
    if (activeSkillsMap) {
        const esenciaFuego = newPersonaje.habilidadesAprendidas.find((h: HabilidadAprendida) => h.habilidadId === 'skill-mage-fire-passive-1');
        if (esenciaFuego) {
            const skillDef = activeSkillsMap['skill-mage-fire-passive-1'];
            if (skillDef) {
                const masterIndex = esenciaFuego.nivelMaestria - 1;
                bonoQuemadura = skillDef.maestria.efectosPorNivel.valor?.[masterIndex] as number || 0;
            }
        }
    }
    newStatsDerivadas.dañoQuemaduraPorTurno = Math.floor((10 + totalAttributes.inteligencia * 0.2 + bonoQuemadura) * bonoMagicoPct);
    
    let bonoCuchillaViento = 0;
    if (activeSkillsMap) {
        const filoTifon = newPersonaje.habilidadesAprendidas.find((h: HabilidadAprendida) => h.habilidadId === 'skill-mage-wind-passive-1');
        if (filoTifon) {
            const skillDef = activeSkillsMap['skill-mage-wind-passive-1'];
            if (skillDef) {
                const masterIndex = filoTifon.nivelMaestria - 1;
                bonoCuchillaViento = skillDef.maestria.efectosPorNivel.valor?.[masterIndex] as number || 0;
            }
        }
    }
    newStatsDerivadas.dañoCuchillaVientoPorTurno = Math.floor((10 + totalAttributes.inteligencia * 0.2 + bonoCuchillaViento) * bonoMagicoPct);
    
    newStatsDerivadas.dañoVenenoPorTurno = Math.floor((8 + totalAttributes.inteligencia * 0.15) * bonoMagicoPct);
    newStatsDerivadas.dañoSangradoPorTurno = Math.floor((12 + totalAttributes.fuerza * 0.25) * bonoFisicoPct);
    newStatsDerivadas.dañoCorrupcionArcanaPorTurno = Math.floor((15 + totalAttributes.inteligencia * 0.3) * bonoMagicoPct);
    newStatsDerivadas.dañoMaldicionNecroticaPorTurno = Math.floor((10 + totalAttributes.inteligencia * 0.2) * bonoMagicoPct);
    newStatsDerivadas.dañoCongelacionProfundaPorTurno = Math.floor((5 + totalAttributes.inteligencia * 0.1) * bonoMagicoPct);
    newStatsDerivadas.dañoElectrocuciónPorTurno = Math.floor((8 + totalAttributes.inteligencia * 0.18) * bonoMagicoPct);
    newStatsDerivadas.dañoDescomposicionAcidaPorTurno = Math.floor(10 + totalAttributes.constitucion * 0.15);
    newStatsDerivadas.dañoPlagaDeLangostasPorTurno = Math.floor((18 + totalAttributes.inteligencia * 0.1) * bonoMagicoPct);
    newStatsDerivadas.drenadoTormentoPsiquicoPorTurno = Math.floor(10 + totalAttributes.inteligencia * 0.1);
    
    if (activeSkillsMap) {
        const familiarSkill = newPersonaje.habilidadesAprendidas.find((h: HabilidadAprendida) => h.habilidadId === 'skill-mage-arcane-familiar');
        if (familiarSkill) {
            const familiarDef = activeSkillsMap['skill-mage-arcane-familiar'];
            if (familiarDef) {
                const masterIndex = familiarSkill.nivelMaestria - 1;
                const familiarBaseDamage = familiarDef.maestria.efectosPorNivel.valor?.[masterIndex];
                newStatsDerivadas.dañoFamiliarArcanoPorTurno = Math.floor((Number(familiarBaseDamage) || 0) + totalAttributes.inteligencia * 0.75);
            }
        }
    }
    
    let regeneracionBase = 0;
    let regeneracionEscala = 0;
    if (activeSkillsMap) {
        const luzRestauradora = newPersonaje.habilidadesAprendidas.find((h: HabilidadAprendida) => h.habilidadId === 'skill-novice-restoring-light');
        if (luzRestauradora) {
            const skillDef = activeSkillsMap['skill-novice-restoring-light'];
            const regenEffect = skillDef?.efectosSecundarios?.find(e => e.efectoId === 'regeneracion');
            if (regenEffect) {
                regeneracionBase = regenEffect.dañoBase || 0;
                if (regenEffect.escalaCon) {
                    const attrValue = totalAttributes[regenEffect.escalaCon.atributo as keyof Personaje['atributos']] || 0;
                    regeneracionEscala = attrValue * regenEffect.escalaCon.modificador;
                }
            }
        }
    }
    newStatsDerivadas.curacionRegeneracionPorTurno = Math.floor((regeneracionBase + regeneracionEscala) * bonoCuracionPct);
    
    newStatsDerivadas.restauracionManaPorTurno = Math.floor(10 + totalAttributes.inteligencia * 0.1);
    newStatsDerivadas.restauracionEnergiaPorTurno = Math.floor(10 + totalAttributes.constitucion * 0.1);
    newStatsDerivadas.escudoDeLuzPorTurno = Math.floor(20 + totalAttributes.inteligencia * 0.5);

    newStatsDerivadas.resistenciaVeneno = Math.floor(totalAttributes.constitucion * 0.3) + Math.floor(totalAttributes.suerte * 0.1);
    newStatsDerivadas.resistenciaParalisis = Math.floor(totalAttributes.fuerza * 0.3) + Math.floor(totalAttributes.suerte * 0.1);
    newStatsDerivadas.resistenciaPetrificacion = Math.floor(totalAttributes.constitucion * 0.5);
    newStatsDerivadas.resistenciaSangrado = Math.floor(totalAttributes.vitalidad * 0.3) + Math.floor(totalAttributes.suerte * 0.1);
    newStatsDerivadas.resistenciaQuemadura = Math.floor(totalAttributes.vitalidad * 0.2) + Math.floor(totalAttributes.inteligencia * 0.1);
    newStatsDerivadas.resistenciaSilencio = Math.floor(totalAttributes.inteligencia * 0.5);
    newStatsDerivadas.resistenciaCeguera = Math.floor(totalAttributes.destreza * 0.3) + Math.floor(totalAttributes.suerte * 0.1);
    newStatsDerivadas.resistenciaConfusion = Math.floor(totalAttributes.inteligencia * 0.3) + Math.floor(totalAttributes.suerte * 0.2);
    newStatsDerivadas.resistenciaSueño = Math.floor(totalAttributes.constitucion * 0.3) + Math.floor(totalAttributes.inteligencia * 0.2);
    newStatsDerivadas.resistenciaMaldicion = Math.floor(totalAttributes.suerte * 0.5);
    newStatsDerivadas.resistenciaAturdimiento = Math.floor(totalAttributes.constitucion * 0.4) + Math.floor(totalAttributes.suerte * 0.1);

    return { stats: newStatsDerivadas, bonuses, totalAttributes, noviceLevelBonuses };
};
