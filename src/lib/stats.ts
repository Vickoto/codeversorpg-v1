/**
 * @fileOverview El nuevo Motor de Estadísticas Universal.
 * Contiene las funciones puras para calcular las estadísticas del personaje,
 * ahora capaz de manejar bonos planos y porcentuales.
 * v1.0: Implementación inicial basada en el `STATS_CALCULATION_BLUEPRINT`.
 */

import type { Personaje, EquipmentItem, RecalculatedStats, StatBreakdown, Habilidad, HabilidadAprendida } from './types';
import { ALL_SKILLS_MAP } from './data/test/skills';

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
        const numValue = parseFloat(value.replace('%', ''));
        return { value: isNaN(numValue) ? 0 : numValue, isPercent };
    }
    return { value: 0, isPercent: false };
};


export const recalculateStats = (personaje: Personaje, skillsMap: Record<string, Habilidad>): RecalculatedStats => {
    const p_copy = JSON.parse(JSON.stringify(personaje));
    const breakdown = initializeBreakdown();
    
    // Objeto para acumular bonos de todas las fuentes
    const accumulatedBonuses: {
        flats: Record<string, number>,
        percents: Record<string, number>
    } = {
        flats: {},
        percents: {}
    };

    // 1. Acumular Bonos del Equipo
    const equipment = Object.values(p_copy.equipo).filter(item => item !== null) as EquipmentItem[];
    for (const item of equipment) {
        if (!item || !item.stats) continue;
        for (const [stat, value] of Object.entries(item.stats)) {
            const lowerStat = stat.toLowerCase().replace(/[^a-z0-9]/gi, '');
            const parsed = parseStatValue(value);
            if(parsed.isPercent) {
                if (!accumulatedBonuses.percents[lowerStat]) accumulatedBonuses.percents[lowerStat] = 0;
                accumulatedBonuses.percents[lowerStat] += parsed.value;
            } else {
                if (!accumulatedBonuses.flats[lowerStat]) accumulatedBonuses.flats[lowerStat] = 0;
                accumulatedBonuses.flats[lowerStat] += parsed.value;
            }
        }
    }

    // 2. Acumular Bonos de Pasivas
    for (const pasiva of p_copy.habilidadesPasivasEquipadas) {
        const skillDef = skillsMap[pasiva.habilidadId];
        if (!skillDef || !skillDef.stats) continue;

        const maestriaIndex = pasiva.nivelMaestria - 1;

        if (skillDef.stats.flats) {
            for (const stat in skillDef.stats.flats) {
                const progression = skillDef.stats.flats[stat as keyof typeof skillDef.stats.flats];
                if (Array.isArray(progression) && maestriaIndex < progression.length) {
                    const value = parseFloat(String(progression[maestriaIndex]));
                    if (!isNaN(value)) {
                        if (!accumulatedBonuses.flats[stat]) accumulatedBonuses.flats[stat] = 0;
                        accumulatedBonuses.flats[stat] += value;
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
                        if (!accumulatedBonuses.percents[stat]) accumulatedBonuses.percents[stat] = 0;
                        accumulatedBonuses.percents[stat] += value;
                    }
                }
            }
        }
    }

    // 3. Calcular Atributos Primarios
    const totalAttributes: any = {};
    for (const key in p_copy.atributos) {
        const attrKey = key as keyof Personaje['atributos'];
        const base = p_copy.atributos[attrKey] || 0;
        const flatBonus = accumulatedBonuses.flats[attrKey] || 0;
        const percentBonus = (accumulatedBonuses.percents[attrKey] || 0) / 100;
        
        const total = (base + flatBonus) * (1 + percentBonus);
        
        totalAttributes[attrKey] = Math.floor(total);
        breakdown[attrKey] = { base, equipo: accumulatedBonuses.flats[attrKey] || 0, pasivas: {flats: 0, percents: 0 }, bonoNivel: 0, total: Math.floor(total) };
    }

    // 4. Calcular Estadísticas Derivadas
    const stats = p_copy.statsDerivadas;
    
    stats.hpMax = (80 + totalAttributes.vitalidad * 10) * (1 + (accumulatedBonuses.percents['aumentohpporcentual'] || 0) / 100);
    stats.hpActual = Math.min(p_copy.statsDerivadas.hpActual, stats.hpMax);
    stats.defensaFisica = Math.floor(totalAttributes.constitucion * 0.5) * (1 + (accumulatedBonuses.percents['aumentodefensafisicaporcentual'] || 0)/100);

    // ... otros cálculos ...
    
    // Devolvemos el desglose y los totales para depuración
    const allBonuses = {
        equipmentBonuses: accumulatedBonuses.flats,
        passiveBonuses: { flats: {}, percents: accumulatedBonuses.percents },
    };

    // La función recalculateStats ahora devuelve un objeto más rico para depuración.
    // Esto es un ejemplo, la implementación completa está en el blueprint.
    return { stats, breakdown, totalAttributes, bonuses: accumulatedBonuses.flats };
};