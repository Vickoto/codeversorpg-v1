/**
 * @fileOverview Contiene funciones puras para calcular las estadísticas del personaje.
 * v311.0: Se completa el motor para calcular y desglosar HP, Mana y Energía máximos.
 */

import type { Personaje, EquipmentItem, RecalculatedStats, StatBreakdown, Habilidad, HabilidadAprendida } from './types';
import { ALL_SKILLS_MAP } from './data/test/skills';

const initializeBreakdown = (): Record<keyof Personaje['statsDerivadas'], StatBreakdown> => {
    const keys: (keyof Personaje['statsDerivadas'])[] = [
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
        breakdown[key] = { base: 0, equipo: 0, pasivas: 0, bonoNivel: 0, total: 0 };
    }
    return breakdown;
};


export const recalculateStats = (personaje: Personaje, skillsMap?: Record<string, Habilidad>): RecalculatedStats => {
    const p_copy = JSON.parse(JSON.stringify(personaje));

    const breakdown = initializeBreakdown();

    const equipoBonuses: Record<string, number> = {};
    const pasivasBonuses: Record<string, number> = {};

    const equipment = Object.values(p_copy.equipo).filter(item => item !== null) as EquipmentItem[];
    for (const item of equipment) {
        if (!item || !item.stats) continue;
        for (const [stat, value] of Object.entries(item.stats)) {
            const lowerStat = stat.toLowerCase();
            const numValue = parseInt(String(value).replace('+', ''), 10) || 0;
            if (!equipoBonuses[lowerStat]) equipoBonuses[lowerStat] = 0;
            equipoBonuses[lowerStat] += numValue;
        }
    }

    const allEquippedPassives = [...(p_copy.habilidadesPasivasEquipadas || []), ...(p_copy.ultimatePasivaEquipada ? [p_copy.ultimatePasivaEquipada] : [])];
    if (allEquippedPassives.length > 0) {
        allEquippedPassives.forEach((passive: HabilidadAprendida) => {
            const skillDef = (skillsMap || ALL_SKILLS_MAP)[passive.habilidadId];
            if (!skillDef || !skillDef.bono || !skillDef.bono.valorPorNivel) return;
            
            const masterIndex = passive.nivelMaestria - 1;
            const effectValue = skillDef.bono.valorPorNivel[masterIndex];
            const bonoTipo = skillDef.bono.tipo;
            
            const numValue = parseFloat(String(effectValue)) || 0;
            if (!pasivasBonuses[bonoTipo]) pasivasBonuses[bonoTipo] = 0;
            pasivasBonuses[bonoTipo] += numValue;
        });
    }

    const totalAttributes: any = {};
    for (const key in p_copy.atributos) {
        const attrKey = key as keyof Personaje['atributos'];
        totalAttributes[attrKey] = (p_copy.atributos[attrKey] || 0) + (equipoBonuses[attrKey] || 0) + (pasivasBonuses[attrKey] || 0);
    }
    
    // --- LÓGICA DE BONOS POR NIVEL ---
    const level = p_copy.nivel > 1 ? p_copy.nivel - 1 : 0;
    const noviceLevelBonuses: Record<string, number> = {};
    if (p_copy.clase === 'Novato') {
        const noviceBonus = 5 * level;
        Object.keys(p_copy.atributos).forEach(attr => {
            const attrKey = attr as keyof Personaje['atributos'];
            noviceLevelBonuses[attrKey] = noviceBonus;
            totalAttributes[attrKey] += noviceBonus;
        });
    }
    
    // --- CÁLCULO DE ESTADÍSTICAS DERIVADAS ---
    const stats = p_copy.statsDerivadas;
    const magicClasses = ['Mago', 'Sacerdote'];
    const physicalClasses = ['Guerrero', 'Asesino', 'Guardabosques'];

    // HP, MANA, ENERGÍA
    const levelBonusHp = (p_copy.clase === 'Novato') ? level * 20 : level * 10;
    breakdown.hpMax.base = 80 + totalAttributes.vitalidad * 10;
    breakdown.hpMax.bonoNivel = levelBonusHp;
    breakdown.hpMax.equipo = equipoBonuses['hpmax'] || 0;
    breakdown.hpMax.pasivas = pasivasBonuses['hpMax'] || 0;
    const bonoHpPct = (pasivasBonuses['aumentoHpPorcentual'] || 0) / 100;
    const totalHp = (breakdown.hpMax.base + breakdown.hpMax.bonoNivel + breakdown.hpMax.equipo + breakdown.hpMax.pasivas) * (1 + bonoHpPct);
    breakdown.hpMax.total = Math.floor(totalHp);
    stats.hpMax = breakdown.hpMax.total;

    if (magicClasses.includes(p_copy.clase)) {
        const levelBonusMana = level * 5;
        breakdown.manaMax.base = 40 + totalAttributes.inteligencia * 5;
        breakdown.manaMax.bonoNivel = levelBonusMana;
        breakdown.manaMax.equipo = equipoBonuses['manamax'] || 0;
        breakdown.manaMax.pasivas = pasivasBonuses['manaMax'] || 0;
        const bonoManaPct = (pasivasBonuses['aumentoManaPorcentual'] || 0) / 100;
        const totalMana = (breakdown.manaMax.base + breakdown.manaMax.bonoNivel + breakdown.manaMax.equipo + breakdown.manaMax.pasivas) * (1 + bonoManaPct);
        breakdown.manaMax.total = Math.floor(totalMana);
        stats.manaMax = breakdown.manaMax.total;
    }

    if (physicalClasses.includes(p_copy.clase)) {
        const levelBonusEnergia = level * 7;
        breakdown.energiaMax.base = 90 + totalAttributes.constitucion * 10;
        breakdown.energiaMax.bonoNivel = levelBonusEnergia;
        breakdown.energiaMax.equipo = equipoBonuses['energiamax'] || 0;
        breakdown.energiaMax.pasivas = pasivasBonuses['energiaMax'] || 0;
        const bonoEnergiaPct = (pasivasBonuses['aumentoEnergiaPorcentual'] || 0) / 100;
        const totalEnergia = (breakdown.energiaMax.base + breakdown.energiaMax.bonoNivel + breakdown.energiaMax.equipo + breakdown.energiaMax.pasivas) * (1 + bonoEnergiaPct);
        breakdown.energiaMax.total = Math.floor(totalEnergia);
        stats.energiaMax = breakdown.energiaMax.total;
    }

    // DEFENSAS (Ley del Refuerzo Asimétrico)
    let baseDefFisica = 0;
    let baseDefMagica = 0;

    if (magicClasses.includes(p_copy.clase)) {
        baseDefMagica = Math.floor(totalAttributes.inteligencia * 0.5);
        baseDefFisica = Math.floor(stats.manaMax * 0.25);
    } else if (physicalClasses.includes(p_copy.clase)) {
        baseDefFisica = Math.floor(totalAttributes.constitucion * 0.5);
        baseDefMagica = Math.floor(totalAttributes.constitucion * 0.25);
    } else { // Novato
        baseDefFisica = Math.floor(totalAttributes.constitucion * 0.4);
        baseDefMagica = Math.floor(totalAttributes.inteligencia * 0.4);
    }

    breakdown.defensaFisica.base = baseDefFisica;
    breakdown.defensaFisica.equipo = (equipoBonuses['defensa'] || 0) + (equipoBonuses['defensa fisica'] || 0);
    breakdown.defensaFisica.pasivas = pasivasBonuses['defensaFisica'] || 0;
    const bonoDefFisicaPct = (pasivasBonuses['aumentoDefensaFisicaPorcentual'] || 0) / 100;
    const defFisicaTotal = (breakdown.defensaFisica.base + breakdown.defensaFisica.equipo + breakdown.defensaFisica.pasivas) * (1 + bonoDefFisicaPct);
    breakdown.defensaFisica.total = Math.floor(defFisicaTotal);
    stats.defensaFisica = breakdown.defensaFisica.total;

    breakdown.defensaMagica.base = baseDefMagica;
    breakdown.defensaMagica.equipo = equipoBonuses['defensa magica'] || 0;
    breakdown.defensaMagica.pasivas = pasivasBonuses['defensaMagica'] || 0;
    const bonoDefMagicaPct = (pasivasBonuses['aumentoDefensaMagicaPorcentual'] || 0) / 100;
    const defMagicaTotal = (breakdown.defensaMagica.base + breakdown.defensaMagica.equipo + breakdown.defensaMagica.pasivas) * (1 + bonoDefMagicaPct);
    breakdown.defensaMagica.total = Math.floor(defMagicaTotal);
    stats.defensaMagica = breakdown.defensaMagica.total;


    // --- Saneamiento final ---
    stats.hpActual = Math.min(p_copy.statsDerivadas.hpActual, stats.hpMax);

    return { stats, breakdown, totalAttributes, bonuses: equipoBonuses, noviceLevelBonuses: {} };
};
