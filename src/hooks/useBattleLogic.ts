/**
 * @fileOverview Papiro de Guerra (Simulación).
 * Este hook encapsula toda la lógica para una sesión de combate.
 * AHORA implementa la lógica de IA del enemigo, sus ataques y las recompensas de batalla.
 */

'use client';
 
import { useState, useCallback } from 'react';
import type { Personaje, Enemy, BattleLogEntry, Habilidad, HabilidadAprendida, InventoryItem, EquipmentItem } from '@/lib/types';
import { useNotification } from '@/hooks/useNotification';
import { ALL_SKILLS_MAP } from '@/lib/data/test/skills';
import { calculateSkillDamage, getResourceGain } from '@/lib/combat';
import { LOGROS } from '@/lib/data/logros/logros';

export function useBattleLogic(
    personaje: Personaje | null, 
    totalAttributes: any,
    updatePersonajeState: (updater: (p: Personaje) => Personaje) => void
) {
    const { notify } = useNotification();
    const [enemy, setEnemy] = useState<Enemy | null>(null);
    const [isBattleArenaOpen, setIsBattleArenaOpen] = useState(false);
    const [battleLayouts, setBattleLayouts] = useState<Record<string, any>>({});
    const [isFamiliarActive, setIsFamiliarActive] = useState(false);
    const [familiarAttackCounter, setFamiliarAttackCounter] = useState(0);
    const [usedSkills, setUsedSkills] = useState<string[]>([]);


    const handleStartBattle = useCallback(() => {
        if (!personaje || !enemy) {
            notify({ variant: 'destructive', title: 'Faltan Combatientes', description: 'Asegúrate de que tanto el héroe como el adversario estén listos.' });
            return;
        }
        setIsFamiliarActive(false);
        setFamiliarAttackCounter(0);
        setUsedSkills([]); // Limpiar habilidades usadas al inicio
        setIsBattleArenaOpen(true);
    }, [personaje, enemy, notify]);

    const handleFleeBattle = useCallback(() => {
        setIsBattleArenaOpen(false);
        notify({title: "Retirada Táctica", description: "Has abandonado el combate."});
    }, [notify]);
    
    const handleBattleEnd = useCallback((result: 'win' | 'lose') => {
        if (!personaje) return;
        
        // Procesar recompensas de maestría
        const masteryUpdates: { skillName: string, newLevel: number, evolution: string | null }[] = [];
        updatePersonajeState(p => {
            let p_copy = JSON.parse(JSON.stringify(p));
            usedSkills.forEach(skillId => {
                const learnedSkill = p_copy.habilidadesAprendidas.find((h: HabilidadAprendida) => h.habilidadId === skillId);
                const skillDef = ALL_SKILLS_MAP[skillId];
                if (!learnedSkill || !skillDef || skillDef.tipo === 'Pasiva') return;

                const xpGainMapping: Record<number, number> = { 1: 10, 2: 8, 3: 6, 4: 5 };
                const xpGained = xpGainMapping[learnedSkill.nivelMaestria] || 4;
                learnedSkill.xpMaestria += xpGained;

                if (learnedSkill.xpMaestria >= learnedSkill.xpProximoNivelMaestria) {
                    learnedSkill.nivelMaestria += 1;
                    learnedSkill.xpMaestria = 0;
                    const xpNextLevelMapping: Record<number, number> = { 2: 150, 3: 250, 4: 400 };
                    learnedSkill.xpProximoNivelMaestria = xpNextLevelMapping[learnedSkill.nivelMaestria] || learnedSkill.xpProximoNivelMaestria;
                    
                    if (skillDef.evoluciones && learnedSkill.nivelMaestria >= skillDef.evoluciones.nivelMaestriaRequerido) {
                        const nextSkillId = skillDef.evoluciones.siguienteHabilidadId;
                        const nextSkillDef = ALL_SKILLS_MAP[nextSkillId];
                        if (nextSkillDef) {
                            p_copy.habilidadesAprendidas = p_copy.habilidadesAprendidas.filter((h: HabilidadAprendida) => h.habilidadId !== skillId);
                            p_copy.habilidadesAprendidas.push({
                                habilidadId: nextSkillId, nivelMaestria: 1, xpMaestria: 0, xpProximoNivelMaestria: 100,
                            });
                            const equippedIndex = p_copy.habilidadesEquipadas.findIndex((h: HabilidadAprendida | null) => h?.habilidadId === skillId);
                            if (equippedIndex !== -1) p_copy.habilidadesEquipadas[equippedIndex]!.habilidadId = nextSkillId;
                            masteryUpdates.push({ skillName: skillDef.nombre, newLevel: learnedSkill.nivelMaestria, evolution: nextSkillDef.nombre });
                        }
                    } else {
                         masteryUpdates.push({ skillName: skillDef.nombre, newLevel: learnedSkill.nivelMaestria, evolution: null });
                    }
                }
            });
            return p_copy;
        });

        masteryUpdates.forEach(update => {
            if (update.evolution) {
                notify({title: '¡EVOLUCIÓN!', description: `${update.skillName} ha evolucionado a ${update.evolution}!`});
            } else {
                notify({title: '¡Maestría Mejorada!', description: `${update.skillName} ha alcanzado el Nivel de Maestría ${update.newLevel}.`});
            }
        });


        // Procesar recompensas de batalla
        if (result === 'win' && enemy?.battleRewards) {
            const { xpGained, xpJobGained, codexGained, loot } = enemy.battleRewards;

            updatePersonajeState(p => {
                let p_copy = JSON.parse(JSON.stringify(p));
                p_copy.xp += xpGained;
                p_copy.job.xpJob += xpJobGained;
                p_copy.codex += codexGained;

                if (!p_copy.logros.includes(LOGROS.PRIMERA_VICTORIA.id)) {
                    p_copy.logros.push(LOGROS.PRIMERA_VICTORIA.id);
                }

                loot.forEach((item: InventoryItem | EquipmentItem) => {
                    if ('stats' in item) { // Es EquipmentItem
                        p_copy.inventario.equipamiento.push(item);
                    } else { // Es InventoryItem
                        const existingItem = p_copy.inventario.consumibles.find((i: InventoryItem) => i.id === item.id) || p_copy.inventario.materiales.find((i: InventoryItem) => i.id === item.id) || p_copy.inventario.objetosClave.find((i: InventoryItem) => i.id === item.id);
                        if (existingItem) {
                            existingItem.cantidad += item.cantidad;
                        } else {
                            if (item.id.includes('consumable')) p_copy.inventario.consumibles.push(item);
                            else if (item.id.includes('material')) p_copy.inventario.materiales.push(item);
                            else p_copy.inventario.objetosClave.push(item);
                        }
                    }
                });

                // Check for level ups
                while (p_copy.xp >= p_copy.xpSiguienteNivel) {
                    p_copy.nivel += 1;
                    p_copy.xp -= p_copy.xpSiguienteNivel;
                    p_copy.xpSiguienteNivel = Math.floor(p_copy.xpSiguienteNivel * 1.5);
                    p_copy.puntosDisponibles += 1;
                    notify({ title: "¡Subiste de Nivel!", description: `Has alcanzado el nivel ${p_copy.nivel}.` });
                }
                while (p_copy.job.xpJob >= p_copy.job.xpSiguienteNivelJob) {
                    p_copy.job.nivelJob += 1;
                    p_copy.job.xpJob -= p_copy.job.xpSiguienteNivelJob;
                    p_copy.job.xpSiguienteNivelJob = Math.floor(p_copy.job.xpSiguienteNivelJob * 1.2);
                    notify({ title: "¡Nivel de Job Aumentado!", description: `Has alcanzado el nivel de job ${p_copy.job.nivelJob}.` });
                }

                return p_copy;
            });
            
            notify({ title: "¡Victoria!", description: `Ganaste ${xpGained} XP, ${xpJobGained} Job XP y ${codexGained} Codex.` });
            loot.forEach(item => notify({ title: "Botín Obtenido", description: `${item.nombre} x${item.cantidad || 1}` }));
        } else if (result === 'lose') {
            notify({ variant: 'destructive', title: "Derrota", description: "Has sido superado en combate." });
        }
        
        setTimeout(() => setIsBattleArenaOpen(false), 3000);
    }, [enemy, personaje, updatePersonajeState, notify, usedSkills]);


    const handleSkillExecute = useCallback((skillId: string, targets: (Personaje | Enemy)[]) => {
        const battleLog: BattleLogEntry[] = [];
        const damageEvents: any[] = [];

        if (!personaje) return { damageEvents, battleLog, isBattleOver: false };

        const skillDef = ALL_SKILLS_MAP[skillId];
        if (!skillDef) return { damageEvents, battleLog, isBattleOver: false };
        
        // Verificar y deducir coste de recurso
        let canAfford = true;
        if (skillDef.costeMana && personaje.statsDerivadas.manaActual < skillDef.costeMana) {
            notify({ variant: 'destructive', title: 'Maná Insuficiente' });
            canAfford = false;
        }
        if (skillDef.costeEnergia && personaje.statsDerivadas.energiaActual < skillDef.costeEnergia) {
            notify({ variant: 'destructive', title: 'Energía Insuficiente' });
            canAfford = false;
        }
        if (!canAfford) return { damageEvents: [], battleLog: [], isBattleOver: false };

        updatePersonajeState(p => {
            let p_copy = JSON.parse(JSON.stringify(p));
            if (skillDef.costeMana) p_copy.statsDerivadas.manaActual -= skillDef.costeMana;
            if (skillDef.costeEnergia) p_copy.statsDerivadas.energiaActual -= skillDef.costeEnergia;
            return p_copy;
        });
        
        // Registrar habilidad usada para maestría
        if (skillDef.tipo !== 'Pasiva') {
            setUsedSkills(prev => [...prev, skillId]);
        }

        const resourceGain = getResourceGain(personaje, skillDef);
        if (resourceGain) {
            updatePersonajeState(p => {
                let p_copy = JSON.parse(JSON.stringify(p));
                if (resourceGain.type === 'hp') p_copy.statsDerivadas.hpActual = Math.min(p_copy.statsDerivadas.hpMax, p_copy.statsDerivadas.hpActual + resourceGain.amount);
                if (resourceGain.type === 'mana') p_copy.statsDerivadas.manaActual = Math.min(p_copy.statsDerivadas.manaMax, p_copy.statsDerivadas.manaActual + resourceGain.amount);
                if (resourceGain.type === 'energia') p_copy.statsDerivadas.energiaActual = Math.min(p_copy.statsDerivadas.energiaMax, p_copy.statsDerivadas.energiaActual + resourceGain.amount);
                battleLog.push({ id: crypto.randomUUID(), message: `${p.nombre} recupera ${resourceGain.amount} de ${resourceGain.type === 'hp' ? 'vida' : resourceGain.type}.` });
                return p_copy;
            });
        }

        const learnedSkill = personaje.habilidadesAprendidas.find(h => h.habilidadId === skillId);
        
        battleLog.push({id: crypto.randomUUID(), message: `${personaje.nombre} usa ${skillDef.nombre}.`});

        switch(skillDef.tipo) {
            case 'Daño Físico':
            case 'Daño Mágico':
            case 'Ultimate':
                if (!skillDef.escalaCon) break;
                const damage = calculateSkillDamage(personaje, skillDef, learnedSkill, totalAttributes);
                targets.forEach(target => {
                    const isPlayer = 'userId' in target;
                    damageEvents.push({ id: crypto.randomUUID(), amount: damage, type: 'damage-max', isPlayerTarget: isPlayer });
                    battleLog.push({id: crypto.randomUUID(), message: `¡Inflige ${damage} de daño a ${isPlayer ? target.nombre : target.name}!`});
                    
                    if (!isPlayer && enemy) {
                        const newHp = enemy.hp - damage;
                        setEnemy(e => e ? {...e, hp: newHp} : null);
                        if (newHp <= 0) {
                            handleBattleEnd('win');
                        }
                    } else if (isPlayer){
                         updatePersonajeState(p => ({...p, statsDerivadas: {...p.statsDerivadas, hpActual: Math.max(0, p.statsDerivadas.hpActual - damage)}}));
                         if (personaje.statsDerivadas.hpActual - damage <= 0) {
                            handleBattleEnd('lose');
                         }
                    }
                });
                break;
            case 'Curación':
                 const healAmount = calculateSkillDamage(personaje, skillDef, learnedSkill, totalAttributes);
                 targets.forEach(target => {
                    if('userId' in target) {
                        damageEvents.push({ id: crypto.randomUUID(), amount: healAmount, type: 'heal', isPlayerTarget: true });
                        battleLog.push({id: crypto.randomUUID(), message: `¡${target.nombre} recupera ${healAmount} de vida!`});
                        updatePersonajeState(p => ({...p, statsDerivadas: {...p.statsDerivadas, hpActual: Math.min(p.statsDerivadas.hpMax, p.statsDerivadas.hpActual + healAmount)}}));
                    }
                 });
                break;
            case 'Buff':
                battleLog.push({id: crypto.randomUUID(), message: `${personaje.nombre} se siente más fuerte.`});
                break;
            case 'Debuff':
                 targets.forEach(target => {
                    battleLog.push({id: crypto.randomUUID(), message: `¡${'userId' in target ? target.nombre : target.name} se siente más débil!`});
                 });
                break;
        }

        const isBattleOver = enemy ? enemy.hp <= 0 : (personaje.statsDerivadas.hpActual <= 0);
        return { damageEvents, battleLog, isBattleOver };

    }, [personaje, totalAttributes, updatePersonajeState, notify, handleBattleEnd, enemy]);
    
    const handleItemExecute = useCallback((itemId: string, targets: (Personaje | Enemy)[]) => {
      // Lógica para usar objetos
    }, []);
    
    const handleEnemyTurn = useCallback(() => {
        if (!personaje || !enemy || enemy.hp <= 0) return;

        // Simple IA: Elige un ataque al azar (placeholder)
        const enemyDamage = Math.floor(Math.random() * 10) + 15; // 15-25 damage
        
        const newPlayerHp = personaje.statsDerivadas.hpActual - enemyDamage;
        
        updatePersonajeState(p => ({
            ...p,
            statsDerivadas: { ...p.statsDerivadas, hpActual: newPlayerHp }
        }));

        const newLog: BattleLogEntry[] = [{ id: crypto.randomUUID(), message: `${enemy.name} ataca e inflige ${enemyDamage} de daño.` }];
        const newDamageEvents = [{ id: crypto.randomUUID(), amount: enemyDamage, type: 'damage-crit', isPlayerTarget: true }];
        
        if (newPlayerHp <= 0) {
            handleBattleEnd('lose');
        } else {
             // Esto debería estar aquí para que el turno del jugador se active después del ataque del enemigo
        }
        
        return { log: newLog, damage: newDamageEvents };
    }, [personaje, enemy, updatePersonajeState, handleBattleEnd]);

    return {
        enemy,
        setEnemy,
        isBattleArenaOpen,
        setIsBattleArenaOpen,
        battleLayouts,
        setBattleLayouts,
        handleStartBattle,
        handleFleeBattle,
        handleSkillExecute,
        handleItemExecute,
        handleEnemyTurn,
    };
}
