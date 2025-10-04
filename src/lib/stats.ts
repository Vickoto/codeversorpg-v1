/**
 * @fileOverview El nuevo Motor de Estadísticas Universal.
 * Contiene las funciones puras para calcular las estadísticas del personaje,
 * ahora capaz de manejar bonos planos y porcentuales.
 * v2.0: El motor ahora devuelve un desglose completo para una depuración superior.
 */

import type { Personaje, EquipmentItem, RecalculatedStats, Habilidad } from './types';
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
        const numValue = parseFloat(value.replace(/[^\d.-]/g, ''));
        return { value: isNaN(numValue) ? 0 : numValue, isPercent };
    }
    return { value: 0, isPercent: false };
};


export const recalculateStats = (personaje: Personaje): RecalculatedStats => {
    const p_copy = JSON.parse(JSON.stringify(personaje));
    const breakdown = initializeBreakdown();
    
    const accumulatedBonuses: {
        flats: Record<string, number>,
        percents: Record<string, number>
    } = { flats: {}, percents: {} };
    
    const equipment = Object.values(p_copy.equipo).filter(item => item !== null) as EquipmentItem[];
    for (const item of equipment) {
        if (!item || !item.stats) continue;
        for (const [stat, value] of Object.entries(item.stats)) {
            const lowerStat = stat.toLowerCase().replace(/[^a-z0-9]/gi, '');
            const parsed = parseStatValue(value);
            const target = parsed.isPercent ? accumulatedBonuses.percents : accumulatedBonuses.flats;
            if (!target[lowerStat]) target[lowerStat] = 0;
            target[lowerStat] += parsed.value;
        }
    }

    for (const pasiva of p_copy.habilidadesPasivasEquipadas) {
        const skillDef = ALL_SKILLS_MAP[pasiva.habilidadId];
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
    
    const totalAttributes: any = {};
    for (const key in p_copy.atributos) {
        const attrKey = key as keyof Personaje['atributos'];
        const base = p_copy.atributos[attrKey] || 0;
        
        let bonoNivel = 0;
        if (p_copy.clase === 'Novato') {
            bonoNivel = (p_copy.nivel - 1) * 15;
        }

        const flatBonusEquipo = accumulatedBonuses.flats[attrKey] || 0;
        const flatBonusPasivas = 0; // Se asume que las pasivas de atributos primarios son porcentuales
        const percentBonus = (accumulatedBonuses.percents[attrKey] || 0) / 100;
        
        const total = (base + bonoNivel + flatBonusEquipo + flatBonusPasivas) * (1 + percentBonus);
        totalAttributes[attrKey] = Math.floor(total);

        breakdown[attrKey] = {
            base,
            equipo: flatBonusEquipo,
            pasivas: {flats: flatBonusPasivas, percents: (accumulatedBonuses.percents[attrKey] || 0) },
            bonoNivel,
            total: Math.floor(total)
        };
    }
    
    const stats: Personaje['statsDerivadas'] = JSON.parse(JSON.stringify(p_copy.statsDerivadas));
    
    // Aquí irían el resto de cálculos para las estadísticas derivadas, usando totalAttributes
    stats.hpMax = (80 + totalAttributes.vitalidad * 10) * (1 + (accumulatedBonuses.percents['aumentohpporcentual'] || 0) / 100);
    stats.defensaFisica = Math.floor(totalAttributes.constitucion * 0.5) * (1 + (accumulatedBonuses.percents['aumentodefensafisicaporcentual'] || 0)/100);
    stats.ataqueFisicoMin = Math.floor(5 + totalAttributes.fuerza * 1.5);
    stats.ataqueFisicoMax = Math.floor(8 + totalAttributes.fuerza * 1.5);


    // ... resto de los cálculos ...

    // Mantener HP actual dentro de los límites
    stats.hpActual = Math.min(p_copy.statsDerivadas.hpActual, stats.hpMax);
    
    return { 
        stats, 
        breakdown, 
        totalAttributes, 
        bonuses: accumulatedBonuses.flats 
    };
};
