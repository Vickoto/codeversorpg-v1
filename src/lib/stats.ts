/**
 * @fileOverview El Motor de Estadísticas Universal (v5.0 - La Ley del Alma).
 * El motor ahora es consciente del Alma equipada y aplica sus leyes únicas,
 * como el bono de crecimiento del Novato, durante el cálculo.
 */

import type { Personaje, EquipmentItem, RecalculatedStats, Habilidad, StatBreakdown } from './types';
import { ALL_SKILLS_MAP } from './data/test/skills';
import { NovatoSoul } from './data/souls/novato_soul'; // Importamos el alma del Novato

// Objeto para mapear IDs de almas a sus definiciones
const SOULS_MAP: Record<string, any> = {
    'novato': NovatoSoul,
    // Aquí se añadirían otras almas como 'warrior': GuerreroSoul, etc.
};


const initializeBreakdown = (): RecalculatedStats['breakdown'] => {
    const keys: (keyof Personaje['atributos'] | keyof Personaje['statsDerivadas'])[] = [
        'fuerza', 'agilidad', 'destreza', 'inteligencia', 'vitalidad', 'constitucion', 'suerte',
        'hpMax', 'escudo', 'energiaMax', 'manaMax', 'ataqueFisicoMin', 'ataqueFisicoMax', 
        'ataqueMagicoMin', 'ataqueMagicoMax', 'defensaFisica', 'defensaMagica', 'precision', 
        'evasion', 'probCritico', 'dañoCritico', 'velocidadAtaque', 'pasos', 'resistenciaVeneno', 
        'resistenciaParalisis', 'resistenciaPetrificacion', 'resistenciaSangrado', 'resistenciaQuemadura', 
        'resistenciaSilencio', 'resistenciaCeguera', 'resistenciaConfusion', 'resistenciaSueño', 'resistenciaMaldicion', 
        'resistenciaAturdimiento', 'bonoDañoFisicoPorcentual', 'bonoDañoMagicoPorcentual', 'bonoCuracionPorcentual',
        'bonoEscudoPorcentual', 'reduccionCostoManaPorcentual', 'reduccionCostoEnergiaPorcentual', 'aumentoHpPorcentual',
        'aumentoManaPorcentual', 'aumentoEnergiaPorcentual', 'aumentoDefensaFisicaPorcentual', 'aumentoDefensaMagicaPorcentual',
        'reduccionDañoFisicoPorcentual', 'probAturdimientoBono', 'dañoQuemaduraPorTurno', 'dañoVenenoPorTurno', 'dañoSangradoPorTurno',
        'dañoCorrupcionArcanaPorTurno', 'dañoMaldicionNecroticaPorTurno', 'dañoCongelacionProfundaPorTurno',
        'dañoElectrocuciónPorTurno', 'dañoDescomposicionAcidaPorTurno', 'dañoPlagaDeLangostasPorTurno',
        'drenadoTormentoPsiquicoPorTurno', 'dañoCuchillaVientoPorTurno', 'dañoFamiliarArcanoPorTurno',
        'curacionRegeneracionVitalPorTurno', 'restauracionManaPorTurno', 'restauracionEnergiaPorTurno',
        'escudoDeLuzPorTurno', 'bonoFuerzaBuff', 'reduccionDefensaDebuff', 'reduccionVelocidadAtaqueDebuff',
        'probTotalAturdimientoGolpeEscudo', 'hpActual', 'ppActual', 'ppMax', 'energiaActual', 'manaActual',
    ];
    
    const breakdown: any = {};
    for (const key of keys) {
        breakdown[key] = { base: 0, equipo: 0, pasivas: { flats: 0, percents: 0 }, bonoNivel: 0, total: 0 };
    }
    return breakdown;
};

const parseStatValue = (value: string | number): { value: number, isPercent: boolean } => {
    if (typeof value === 'number') {
        return { value, isPercent: false };
    }
    if (typeof value === 'string') {
        const isPercent = value.includes('%');
        const numValue = parseFloat(value.replace(/[^\d.-]/g, ''));
        return { value: isNaN(numValue) ? 0 : numValue, isPercent };
    }
    return { value: 0, isPercent: false };
};


export const recalculateStats = (personaje: Personaje, allSkills: Record<string, Habilidad> = ALL_SKILLS_MAP): RecalculatedStats => {
    const p_copy = JSON.parse(JSON.stringify(personaje));
    const breakdown = initializeBreakdown();
    
    const equipmentBonuses: {
        flats: Record<string, number>,
        percents: Record<string, number>
    } = { flats: {}, percents: {} };
    
    const equipment = Object.values(p_copy.equipo).filter(item => item !== null) as EquipmentItem[];
    for (const item of equipment) {
        if (!item || !item.stats) continue;
        for (const [stat, value] of Object.entries(item.stats)) {
            const lowerStat = stat.toLowerCase().replace(/[^a-z0-9]/gi, '');
            const parsed = parseStatValue(value);
            const target = parsed.isPercent ? equipmentBonuses.percents : equipmentBonuses.flats;
            if (!target[lowerStat]) target[lowerStat] = 0;
            target[lowerStat] += parsed.value;
        }
    }

    const passiveBonuses: {
        flats: Record<string, number>,
        percents: Record<string, number>
    } = { flats: {}, percents: {} };

    for (const pasiva of p_copy.habilidadesPasivasEquipadas) {
        const skillDef = allSkills[pasiva.habilidadId];
        if (!skillDef || !skillDef.stats) continue;
        const maestriaIndex = pasiva.nivelMaestria - 1;

        if (skillDef.stats.flats) {
            for (const stat in skillDef.stats.flats) {
                const progression = skillDef.stats.flats[stat as keyof typeof skillDef.stats.flats];
                if (Array.isArray(progression) && maestriaIndex < progression.length) {
                    const value = parseFloat(String(progression[maestriaIndex]));
                    if (!isNaN(value)) {
                        if (!passiveBonuses.flats[stat]) passiveBonuses.flats[stat] = 0;
                        passiveBonuses.flats[stat] += value;
                    }
                }
            }
        }
        if (skillDef.stats.percents) {
            for (const stat in skillDef.stats.percents) {
                const progression = skillDef.stats.percents[stat as keyof typeof skillDef.stats.percents];
                 if (Array.isArray(progression) && maestriaIndex < progression.length) {
                    const value = parseFloat(String(progression[maestriaIndex]));
                     if (!isNaN(value)) {
                        if (!passiveBonuses.percents[stat]) passiveBonuses.percents[stat] = 0;
                        passiveBonuses.percents[stat] += value;
                    }
                }
            }
        }
    }
    
    // --- LEY DEL ALMA: APLICACIÓN DE BONOS DE CRECIMIENTO ---
    const soulId = p_copy.clase.toLowerCase();
    const soul = SOULS_MAP[soulId];
    let soulGrowthBonuses: Record<string, number> = {};
    if (soul && soul.laws?.growthPerLevel) {
        const growth = soul.laws.growthPerLevel;
        for (const key in growth) {
            soulGrowthBonuses[key] = (p_copy.nivel - 1) * growth[key];
        }
    }
    
    // --- FASE 1: CÁLCULO DE ATRIBUTOS PRIMARIOS ---
    const totalAttributes: any = {};
    for (const key in p_copy.atributos) {
        const attrKey = key as keyof Personaje['atributos'];
        const base = p_copy.atributos[attrKey] || 0;
        const bonoNivel = soulGrowthBonuses[attrKey] || 0;

        const flatBonusEquipo = equipmentBonuses.flats[attrKey] || 0;
        const flatBonusPasivas = passiveBonuses.flats[attrKey] || 0;
        const percentBonusEquipo = (equipmentBonuses.percents[attrKey] || 0) / 100;
        const percentBonusPasivas = (passiveBonuses.percents[attrKey] || 0) / 100;
        
        const total = (base + bonoNivel + flatBonusEquipo + flatBonusPasivas) * (1 + percentBonusEquipo + percentBonusPasivas);
        totalAttributes[attrKey] = Math.floor(total);

        breakdown[attrKey] = {
            base,
            equipo: flatBonusEquipo,
            pasivas: {
              flats: flatBonusPasivas,
              percents: (passiveBonuses.percents[attrKey] || 0) + (equipmentBonuses.percents[attrKey] || 0)
            },
            bonoNivel,
            total: Math.floor(total)
        };
    }
    
    // --- FASE 2: CÁLCULO DE ESTADÍSTICAS DE COMBATE (DERIVADAS) ---
    const stats: Personaje['statsDerivadas'] = JSON.parse(JSON.stringify(p_copy.statsDerivadas));
    
    const hpBase = 80 + (p_copy.nivel * 10);
    const hpFromVit = totalAttributes.vitalidad * 10;
    const hpFromEquip = equipmentBonuses.flats.hpmax || 0;
    const hpFromPassivesFlat = passiveBonuses.flats.hpmax || 0;
    const hpPercentPassive = (passiveBonuses.percents.aumentohpporcentual || 0) / 100;
    stats.hpMax = Math.floor((hpBase + hpFromVit + hpFromEquip + hpFromPassivesFlat) * (1 + hpPercentPassive));
    breakdown.hpMax = { base: hpBase + hpFromVit, equipo: hpFromEquip, pasivas: {flats: hpFromPassivasFlat, percents: hpPercentPassive * 100}, bonoNivel: 0, total: stats.hpMax };
    
    const atkBaseMin = 5 + Math.floor(totalAttributes.fuerza * 1.5);
    const atkBaseMax = 8 + Math.floor(totalAttributes.fuerza * 1.5);
    const atkFromEquip = 0; 
    const atkFromPassivesFlat = passiveBonuses.flats.ataquefisico || 0;
    const atkPercentPassive = (passiveBonuses.percents.bonodañofisicoporcentual || 0) / 100;
    stats.ataqueFisicoMin = Math.floor((atkBaseMin + atkFromEquip + atkFromPassivesFlat) * (1 + atkPercentPassive));
    stats.ataqueFisicoMax = Math.floor((atkBaseMax + atkFromEquip + atkFromPassivesFlat) * (1 + atkPercentPassive));
    breakdown.ataqueFisicoMin = { base: atkBaseMin, equipo: atkFromEquip, pasivas: {flats: atkFromPassivesFlat, percents: atkPercentPassive * 100}, bonoNivel: 0, total: stats.ataqueFisicoMin };
    breakdown.ataqueFisicoMax = { base: atkBaseMax, equipo: atkFromEquip, pasivas: {flats: atkFromPassivesFlat, percents: atkPercentPassive * 100}, bonoNivel: 0, total: stats.ataqueFisicoMax };

    const defBase = Math.floor(totalAttributes.constitucion * 0.5);
    const defFromEquip = equipmentBonuses.flats.defensafisica || 0;
    const defFromPassivesFlat = passiveBonuses.flats.defensafisica || 0;
    const defPercentPassive = (passiveBonuses.percents.aumentodefensafisicaporcentual || 0) / 100;
    stats.defensaFisica = Math.floor((defBase + defFromEquip + defFromPassivesFlat) * (1 + defPercentPassive));
    breakdown.defensaFisica = { base: defBase, equipo: defFromEquip, pasivas: {flats: defFromPassivesFlat, percents: defPercentPassive * 100}, bonoNivel: 0, total: stats.defensaFisica };
    
    stats.hpActual = Math.min(p_copy.statsDerivadas.hpActual, stats.hpMax);
    
    const allFlatBonuses = { ...equipmentBonuses.flats };
    for (const stat in passiveBonuses.flats) {
        allFlatBonuses[stat] = (allFlatBonuses[stat] || 0) + passiveBonuses.flats[stat];
    }
    
    return { 
        stats, 
        breakdown, 
        totalAttributes, 
        bonuses: allFlatBonuses
    };
};
