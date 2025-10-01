/**
 * @fileOverview Contiene funciones puras para calcular las estadísticas del personaje.
 * v313.0: El motor ahora calcula y desglosa las estadísticas de combate secundarias.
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


export const recalculateStats = (personaje: Personaje, skillsMap?: Record<string, Habilidad>): RecalculatedStats => {
    const p_copy = JSON.parse(JSON.stringify(personaje));
    const breakdown = initializeBreakdown();
    const equipoBonuses: Record<string, number> = {};
    const pasivasBonuses: Record<string, number> = {};

    // 1. Calcular Bonos de Equipo
    const equipment = Object.values(p_copy.equipo).filter(item => item !== null) as EquipmentItem[];
    for (const item of equipment) {
        if (!item || !item.stats) continue;
        for (const [stat, value] of Object.entries(item.stats)) {
            const lowerStat = stat.toLowerCase().replace(' ', '');
            const numValue = parseFloat(String(value).replace('%', '')) || 0;
            if (!equipoBonuses[lowerStat]) equipoBonuses[lowerStat] = 0;
            equipoBonuses[lowerStat] += numValue;
        }
    }

    // 2. Calcular Bonos de Pasivas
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

    // 3. Calcular Bonos de Nivel (especialmente para el Novato)
    const level = p_copy.nivel > 1 ? p_copy.nivel - 1 : 0;
    const noviceLevelBonuses: Record<string, number> = {};
    if (p_copy.clase === 'Novato') {
        const noviceBonus = 5 * level;
        Object.keys(p_copy.atributos).forEach(attr => {
            noviceLevelBonuses[attr as keyof Personaje['atributos']] = noviceBonus;
        });
    }

    // 4. Calcular Atributos Totales y llenar su desglose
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
    
    // 5. Calcular Estadísticas Derivadas y llenar su desglose
    const stats = p_copy.statsDerivadas;
    const magicClasses = ['Mago', 'Sacerdote'];
    const physicalClasses = ['Guerrero', 'Asesino', 'Guardabosques'];

    // Recursos
    const levelBonusHp = (p_copy.clase === 'Novato') ? level * 20 : level * 10;
    breakdown.hpMax.base = 80 + totalAttributes.vitalidad * 10;
    breakdown.hpMax.bonoNivel = levelBonusHp;
    breakdown.hpMax.equipo = equipoBonuses['hpmax'] || 0;
    breakdown.hpMax.pasivas = pasivasBonuses['hpMax'] || 0;
    const bonoHpPct = (pasivasBonuses['aumentoHpPorcentual'] || 0) / 100;
    const totalHp = (breakdown.hpMax.base + breakdown.hpMax.bonoNivel + breakdown.hpMax.equipo + breakdown.hpMax.pasivas) * (1 + bonoHpPct);
    breakdown.hpMax.total = Math.floor(totalHp);
    stats.hpMax = breakdown.hpMax.total;
    stats.hpActual = Math.min(p_copy.statsDerivadas.hpActual, stats.hpMax);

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
    
    // Escudo
    breakdown.escudo.base = 0;
    breakdown.escudo.equipo = equipoBonuses['escudo'] || 0;
    breakdown.escudo.pasivas = pasivasBonuses['escudo'] || 0;
    stats.escudo = breakdown.escudo.total = breakdown.escudo.base + breakdown.escudo.equipo + breakdown.escudo.pasivas;

    // Daño
    breakdown.ataqueFisicoMin.base = 5;
    breakdown.ataqueFisicoMin.equipo = (equipoBonuses['dañomin'] || 0) + (equipoBonuses['daño'] || 0);
    breakdown.ataqueFisicoMin.pasivas = Math.floor(totalAttributes.fuerza * 1.5);
    stats.ataqueFisicoMin = breakdown.ataqueFisicoMin.total = breakdown.ataqueFisicoMin.base + breakdown.ataqueFisicoMin.equipo + breakdown.ataqueFisicoMin.pasivas;

    breakdown.ataqueFisicoMax.base = 8;
    breakdown.ataqueFisicoMax.equipo = (equipoBonuses['dañomax'] || 0) + (equipoBonuses['daño'] || 0);
    breakdown.ataqueFisicoMax.pasivas = Math.floor(totalAttributes.fuerza * 1.5);
    stats.ataqueFisicoMax = breakdown.ataqueFisicoMax.total = breakdown.ataqueFisicoMax.base + breakdown.ataqueFisicoMax.equipo + breakdown.ataqueFisicoMax.pasivas;

    breakdown.ataqueMagicoMin.base = 5;
    breakdown.ataqueMagicoMin.equipo = equipoBonuses['dañomágico'] || 0;
    breakdown.ataqueMagicoMin.pasivas = Math.floor(totalAttributes.inteligencia * 1.5);
    stats.ataqueMagicoMin = breakdown.ataqueMagicoMin.total = breakdown.ataqueMagicoMin.base + breakdown.ataqueMagicoMin.equipo + breakdown.ataqueMagicoMin.pasivas;
    
    breakdown.ataqueMagicoMax.base = 8;
    breakdown.ataqueMagicoMax.equipo = equipoBonuses['dañomágico'] || 0;
    breakdown.ataqueMagicoMax.pasivas = Math.floor(totalAttributes.inteligencia * 1.5);
    stats.ataqueMagicoMax = breakdown.ataqueMagicoMax.total = breakdown.ataqueMagicoMax.base + breakdown.ataqueMagicoMax.equipo + breakdown.ataqueMagicoMax.pasivas;

    // Defensas
    let baseDefFisica = 0, baseDefMagica = 0;
    if (magicClasses.includes(p_copy.clase)) { baseDefMagica = Math.floor(totalAttributes.inteligencia * 0.5); baseDefFisica = level * 1; }
    else if (physicalClasses.includes(p_copy.clase)) { baseDefFisica = Math.floor(totalAttributes.constitucion * 0.5); baseDefMagica = level * 1; }
    else { baseDefFisica = Math.floor(totalAttributes.constitucion * 0.4); baseDefMagica = Math.floor(totalAttributes.inteligencia * 0.4); }

    breakdown.defensaFisica.base = baseDefFisica;
    breakdown.defensaFisica.equipo = (equipoBonuses['defensa'] || 0) + (equipoBonuses['defensafisica'] || 0);
    breakdown.defensaFisica.pasivas = pasivasBonuses['defensaFisica'] || 0;
    const bonoDefFisicaPct = ((equipoBonuses['defensafisica%'] || 0) + (pasivasBonuses['aumentoDefensaFisicaPorcentual'] || 0)) / 100;
    stats.defensaFisica = breakdown.defensaFisica.total = Math.floor((breakdown.defensaFisica.base + breakdown.defensaFisica.equipo + breakdown.defensaFisica.pasivas) * (1 + bonoDefFisicaPct));
    
    breakdown.defensaMagica.base = baseDefMagica;
    breakdown.defensaMagica.equipo = equipoBonuses['defensamagica'] || 0;
    breakdown.defensaMagica.pasivas = pasivasBonuses['defensaMagica'] || 0;
    const bonoDefMagicaPct = ((equipoBonuses['defensamagica%'] || 0) + (pasivasBonuses['aumentoDefensaMagicaPorcentual'] || 0)) / 100;
    stats.defensaMagica = breakdown.defensaMagica.total = Math.floor((breakdown.defensaMagica.base + breakdown.defensaMagica.equipo + breakdown.defensaMagica.pasivas) * (1 + bonoDefMagicaPct));

    // Otras stats
    stats.precision = 90 + Math.floor(totalAttributes.destreza * 0.5) + (equipoBonuses['precision'] || 0) + (pasivasBonuses['precision'] || 0);
    stats.evasion = 5 + Math.floor(totalAttributes.agilidad * 0.25) + (equipoBonuses['evasion'] || 0) + (pasivasBonuses['evasion'] || 0);
    stats.probCritico = 5 + Math.floor(totalAttributes.destreza * 0.3) + (equipoBonuses['prob.crítico'] || 0) + (pasivasBonuses['probCritico'] || 0);
    stats.dañoCritico = 150 + Math.floor(totalAttributes.destreza * 0.5) + (equipoBonuses['dañocrítico'] || 0) + (pasivasBonuses['dañoCritico'] || 0);
    stats.pasos = 1 + Math.floor(totalAttributes.constitucion / 15) + (equipoBonuses['movimiento'] || 0);
    
    stats.dañoQuemaduraPorTurno = (pasivasBonuses['dañoQuemaduraPorTurno'] || 0) + Math.floor(totalAttributes.inteligencia * 0.1);
    stats.curacionRegeneracionVitalPorTurno = (pasivasBonuses['curacionRegeneracionVitalPorTurno'] || 0) + Math.floor(stats.hpMax * 0.02);


    return { stats, breakdown, totalAttributes, bonuses: equipoBonuses, noviceLevelBonuses };
};
