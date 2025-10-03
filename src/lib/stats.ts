/**
 * @fileOverview Contiene funciones puras para calcular las estadísticas del personaje.
 * v353.0: EL MOTOR DE LA VERDAD ABSOLUTA (RESTAURADO). La lógica para leer los bonos de las pasivas
 * ha sido completamente refundada para usar la propiedad `stats` y construir el bono dinámicamente
 * basándose en el `nivelMaestria`, unificando el sistema y erradicando el bug de los bonos estáticos.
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
        breakdown[key] = { base: 0, equipo: 0, pasivas: 0, bonoNivel: 0, total: 0 };
    }
    return breakdown;
};

// Función de ayuda para procesar bonos de un objeto (equipo o pasiva)
const processBonuses = (itemStats: Record<string, string | number>, bonusAccumulator: Record<string, number>) => {
    for (const [stat, value] of Object.entries(itemStats)) {
        const lowerStat = stat.toLowerCase().replace(/[^a-z0-9%]/gi, '');
        const numValue = parseFloat(String(value).replace('%', '')) || 0;
        if (!bonusAccumulator[lowerStat]) bonusAccumulator[lowerStat] = 0;
        bonusAccumulator[lowerStat] += numValue;
    }
};

export const recalculateStats = (personaje: Personaje, skillsMap?: Record<string, Habilidad>): RecalculatedStats => {
    const p_copy = JSON.parse(JSON.stringify(personaje));
    const breakdown = initializeBreakdown();
    const equipoBonuses: Record<string, number> = {};
    const pasivasBonuses: Record<string, number> = {};

    // 1. Calcular Bonos de Equipo
    const equipment = Object.values(p_copy.equipo).filter(item => item !== null) as EquipmentItem[];
    for (const item of equipment) {
        if (!item || !item.stats) continue;
        processBonuses(item.stats, equipoBonuses);
    }

    // 2. Construir y Calcular Bonos de Pasivas (La Nueva Ley de Maestría Dinámica)
    const allEquippedPassives = [...(p_copy.habilidadesPasivasEquipadas || []), ...(p_copy.ultimatePasivaEquipada ? [p_copy.ultimatePasivaEquipada] : [])];
    if (allEquippedPassives.length > 0) {
        allEquippedPassives.forEach((passive: HabilidadAprendida) => {
            const skillDef = (skillsMap || ALL_SKILLS_MAP)[passive.habilidadId];
            if (!skillDef || !skillDef.stats) return;

            let masterIndex = passive.nivelMaestria - 1;
            const dynamicPassiveStats: Record<string, string | number> = {};

            for (const statKey in skillDef.stats) {
                const progressionArray = skillDef.stats[statKey];
                if (!Array.isArray(progressionArray)) continue;

                // Ley del Motor Infalible: Si el nivel excede la progresión, usa el último valor.
                if (masterIndex >= progressionArray.length) {
                    masterIndex = progressionArray.length - 1;
                }
                if (masterIndex < 0) continue;
                
                const effectValue = progressionArray[masterIndex];
                dynamicPassiveStats[statKey] = effectValue;
            }
            
            // Procesar el bono de la pasiva como si fuera una pieza de equipo
            processBonuses(dynamicPassiveStats, pasivasBonuses);
        });
    }

    // 3. Calcular Bonos de Nivel
    const level = p_copy.nivel > 1 ? p_copy.nivel - 1 : 0;
    const noviceLevelBonuses: Record<string, number> = {};
    if (p_copy.clase === 'Novato') {
        const noviceBonus = 5 * level;
        Object.keys(p_copy.atributos).forEach(attr => {
            noviceLevelBonuses[attr as keyof Personaje['atributos']] = noviceBonus;
        });
    }

    // 4. Calcular Atributos Totales y su desglose
    const totalAttributes: any = {};
    for (const key in p_copy.atributos) {
        const attrKey = key as keyof Personaje['atributos'];
        const base = p_copy.atributos[attrKey] || 0;
        const equipo = equipoBonuses[attrKey] || 0;
        const pasivas = pasivasBonuses[attrKey] || 0;
        const bonoNivel = noviceLevelBonuses[attrKey] || 0;
        const total = base + equipo + pasivas + bonoNivel;
        
        totalAttributes[attrKey] = total;
        breakdown[attrKey] = { base, equipo, pasivas, bonoNivel, total };
    }
    
    // 5. Calcular Estadísticas Derivadas y su desglose
    const stats = p_copy.statsDerivadas;
    const magicClasses = ['Mago', 'Sacerdote'];
    const physicalClasses = ['Guerrero', 'Asesino', 'Guardabosques'];

    const calculateStatBreakdown = (statKey: keyof RecalculatedStats['breakdown'], baseValue: number, attributeSources: { attr: keyof typeof totalAttributes, mod: number }[], bonusKeys: string[]) => {
        breakdown[statKey].base = baseValue + attributeSources.reduce((acc, src) => acc + Math.floor(totalAttributes[src.attr] * src.mod), 0);
        breakdown[statKey].equipo = bonusKeys.reduce((acc, key) => acc + (equipoBonuses[key] || 0), 0);
        breakdown[statKey].pasivas = bonusKeys.reduce((acc, key) => acc + (pasivasBonuses[key] || 0), 0);
        
        const total = breakdown[statKey].base + breakdown[statKey].equipo + breakdown[statKey].pasivas;
        stats[statKey] = breakdown[statKey].total = Math.floor(total);
        return total;
    };
    
    // --- Recursos ---
    const levelBonusHp = (p_copy.clase === 'Novato') ? level * 20 : level * 10;
    breakdown.hpMax.base = 80 + totalAttributes.vitalidad * 10;
    breakdown.hpMax.bonoNivel = levelBonusHp;
    breakdown.hpMax.equipo = equipoBonuses['hpmax'] || 0;
    breakdown.hpMax.pasivas = pasivasBonuses['hpmax'] || 0;
    const bonoHpPct = (pasivasBonuses['aumentohpporcentual'] || 0) / 100;
    stats.hpMax = breakdown.hpMax.total = Math.floor((breakdown.hpMax.base + breakdown.hpMax.bonoNivel + breakdown.hpMax.equipo + breakdown.hpMax.pasivas) * (1 + bonoHpPct));
    stats.hpActual = Math.min(p_copy.statsDerivadas.hpActual, stats.hpMax);

    // --- Regeneración de Recursos (LÓGICA EXPLÍCITA) ---
    stats.restauracionManaPorTurno = 0;
    stats.restauracionEnergiaPorTurno = 0;
    stats.curacionRegeneracionVitalPorTurno = pasivasBonuses['curacionregeneracionvitalporturno'] || 0; 

    if (magicClasses.includes(p_copy.clase)) {
        breakdown.manaMax.base = 40 + totalAttributes.inteligencia * 5;
        breakdown.manaMax.bonoNivel = level * 5;
        stats.manaMax = breakdown.manaMax.total = breakdown.manaMax.base + breakdown.manaMax.bonoNivel;
        stats.restauracionManaPorTurno = Math.ceil(stats.manaMax * 0.015) + (pasivasBonuses['restauracionmanaporturno'] || 0);
    } else {
        stats.manaMax = 0;
    }

    if (physicalClasses.includes(p_copy.clase)) {
        breakdown.energiaMax.base = 90 + totalAttributes.constitucion * 10;
        breakdown.energiaMax.bonoNivel = level * 7;
        stats.energiaMax = breakdown.energiaMax.total = breakdown.energiaMax.base + breakdown.energiaMax.bonoNivel;
        stats.restauracionEnergiaPorTurno = Math.ceil(stats.energiaMax * 0.02) + (pasivasBonuses['restauracionenergiaporturno'] || 0);
    } else {
        stats.energiaMax = 0;
    }
    
    if (p_copy.clase === 'Guerrero') {
        stats.restauracionEnergiaPorTurno = (pasivasBonuses['restauracionenergiaporturno'] || 0);
    }

    if (p_copy.clase === 'Novato') {
      stats.curacionRegeneracionVitalPorTurno = Math.ceil(stats.hpMax * 0.01) + (pasivasBonuses['curacionregeneracionvitalporturno'] || 0);
    }
    
    breakdown.escudo.base = 0;
    breakdown.escudo.equipo = equipoBonuses['escudo'] || 0;
    breakdown.escudo.pasivas = pasivasBonuses['escudo'] || 0;
    stats.escudo = breakdown.escudo.total = breakdown.escudo.base + breakdown.escudo.equipo + breakdown.escudo.pasivas;

    // --- Ofensivas y de Combate ---
    calculateStatBreakdown('ataqueFisicoMin', 5, [{attr: 'fuerza', mod: 1.5}], ['dañomin', 'daño']);
    calculateStatBreakdown('ataqueFisicoMax', 8, [{attr: 'fuerza', mod: 1.5}], ['dañomax', 'daño']);
    calculateStatBreakdown('ataqueMagicoMin', 5, [{attr: 'inteligencia', mod: 1.5}], ['dañomágico']);
    calculateStatBreakdown('ataqueMagicoMax', 8, [{attr: 'inteligencia', mod: 1.5}], ['dañomágico']);
    calculateStatBreakdown('precision', 90, [{attr: 'destreza', mod: 0.5}], ['precision']);
    calculateStatBreakdown('evasion', 5, [{attr: 'agilidad', mod: 0.25}], ['evasion']);
    calculateStatBreakdown('probCritico', 5, [{attr: 'destreza', mod: 0.3}, {attr: 'suerte', mod: 0.1}], ['prob.crítico', 'probcritico']);
    calculateStatBreakdown('dañoCritico', 150, [{attr: 'destreza', mod: 0.5}], ['dañocrítico']);
    calculateStatBreakdown('pasos', 1, [{attr: 'constitucion', mod: 1/15}], ['movimiento']);

    // --- Defensivas ---
    let baseDefFisica = 0, baseDefMagica = 0;
    if (magicClasses.includes(p_copy.clase)) { baseDefFisica = level; baseDefMagica = Math.floor(totalAttributes.inteligencia * 0.5); }
    else if (physicalClasses.includes(p_copy.clase)) { baseDefFisica = Math.floor(totalAttributes.constitucion * 0.5); baseDefMagica = level; }
    else { baseDefFisica = Math.floor(totalAttributes.constitucion * 0.4); baseDefMagica = Math.floor(totalAttributes.inteligencia * 0.4); }

    const bonoDefFisicaPct = (pasivasBonuses['aumentodefensafisicaporcentual'] || 0) / 100;
    const totalPlanoDefFisica = calculateStatBreakdown('defensaFisica', baseDefFisica, [], ['defensa', 'defensafisica']);
    stats.defensaFisica = breakdown.defensaFisica.total = Math.floor(totalPlanoDefFisica * (1 + bonoDefFisicaPct));

    const bonoDefMagicaPct = (pasivasBonuses['aumentodefensamagicaporcentual'] || 0) / 100;
    const totalPlanoDefMagica = calculateStatBreakdown('defensaMagica', baseDefMagica, [], ['defensamagica']);
    stats.defensaMagica = breakdown.defensaMagica.total = Math.floor(totalPlanoDefMagica * (1 + bonoDefMagicaPct));
    
    // --- Bonos Porcentuales (se asignan directamente) ---
    stats.bonoDañoFisicoPorcentual = (pasivasBonuses['bonodañofisicoporcentual'] || 0);
    stats.bonoDañoMagicoPorcentual = (pasivasBonuses['bonodañomagicoporcentual'] || 0);
    stats.bonoCuracionPorcentual = (pasivasBonuses['bonocuracionporcentual'] || 0);
    stats.probAturdimientoBono = (pasivasBonuses['probaturdimientobono'] || 0);
    stats.aumentoHpPorcentual = (pasivasBonuses['aumentohpporcentual'] || 0);
    stats.aumentoEnergiaPorcentual = (pasivasBonuses['aumentoenergiaporcentual'] || 0);
    stats.aumentoManaPorcentual = (pasivasBonuses['aumentomanaporcentual'] || 0);
    stats.aumentoDefensaFisicaPorcentual = (pasivasBonuses['aumentodefensafisicaporcentual'] || 0);
    stats.aumentoDefensaMagicaPorcentual = (pasivasBonuses['aumentodefensamagicaporcentual'] || 0);


    // --- DoTs ---
    stats.dañoQuemaduraPorTurno = (pasivasBonuses['dañoquemaduraporturno'] || 0) + Math.floor(totalAttributes.inteligencia * 0.1);
    
    return { stats, breakdown, totalAttributes, bonuses: equipoBonuses, noviceLevelBonuses };
};
