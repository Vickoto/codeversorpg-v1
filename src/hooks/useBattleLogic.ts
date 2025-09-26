/**
 * @fileOverview Papiro de Guerra (Simulación).
 * Este hook encapsula toda la lógica para una sesión de combate.
 * AHORA implementa la lógica de IA del enemigo, sus ataques y las recompensas de batalla.
 */

'use client';
 
import { useState, useCallback } from 'react';
import type { Personaje, Enemy, BattleLogEntry, Habilidad, HabilidadAprendida, InventoryItem, EquipmentItem, BattleResult, BattleRewards } from '@/lib/types';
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
    const [battleResult, setBattleResult] = useState<BattleResult | null>(null);
    const [isRewardsOpen, setIsRewardsOpen] = useState(false);


    const handleStartBattle = useCallback(() => {
        if (!personaje || !enemy) {
            notify({ variant: 'destructive', title: 'Faltan Combatientes', description: 'Asegúrate de que tanto el héroe como el adversario estén listos.' });
            return;
        }
        setIsFamiliarActive(false);
        setFamiliarAttackCounter(0);
        setUsedSkills([]); // Limpiar habilidades usadas al inicio
        setIsBattleArenaOpen(true);
        setBattleResult(null);
    }, [personaje, enemy, notify]);

    const handleFleeBattle = useCallback(() => {
        setIsBattleArenaOpen(false);
        notify({title: "Retirada Táctica", description: "Has abandonado el combate."});
    }, [notify]);
    
    const handleBattleEnd = useCallback((resultType: 'win' | 'lose', rewards?: BattleRewards) => {
        if (!personaje) return;
        
        const oldState = JSON.parse(JSON.stringify(personaje));
        let newState = JSON.parse(JSON.stringify(personaje));

        const masteryUpdates: BattleResult['masteryUpdates'] = [];

        if (resultType === 'win' && rewards) {
            // --- PROCESO DE MAESTRÍA ---
            const skillsToUpdate = [...new Set([...usedSkills, ...(rewards.masteryXpGains?.map(g => g.skillId) || [])])];
            
            skillsToUpdate.forEach(skillId => {
                const learnedSkill = newState.habilidadesAprendidas.find((h: HabilidadAprendida) => h.habilidadId === skillId);
                const skillDef = ALL_SKILLS_MAP[skillId];
                if (!learnedSkill || !skillDef || skillDef.tipo === 'Pasiva') return;

                const masteryGain = rewards.masteryXpGains?.find((g: { skillId: string; }) => g.skillId === skillId)?.xp || 0;
                
                const xpFromUse = usedSkills.includes(skillId) ? 10 : 0;
                const totalXpGained = xpFromUse + masteryGain;

                if (totalXpGained === 0) return;
                
                const oldLevel = learnedSkill.nivelMaestria;
                const oldXp = learnedSkill.xpMaestria;
                const xpToNext = learnedSkill.xpProximoNivelMaestria;
                
                learnedSkill.xpMaestria += totalXpGained;
                let newLevel = oldLevel;

                while (learnedSkill.xpMaestria >= learnedSkill.xpProximoNivelMaestria) {
                    newLevel += 1;
                    learnedSkill.xpMaestria -= learnedSkill.xpProximoNivelMaestria;
                    const xpNextLevelMapping: Record<number, number> = { 2: 150, 3: 250, 4: 400 };
                    learnedSkill.xpProximoNivelMaestria = xpNextLevelMapping[newLevel] || learnedSkill.xpProximoNivelMaestria;
                }
                learnedSkill.nivelMaestria = newLevel;

                const updateInfo: BattleResult['masteryUpdates'][0] = {
                    skillName: skillDef.nombre,
                    oldLevel,
                    newLevel,
                    oldXp,
                    newXp: learnedSkill.xpMaestria,
                    xpToNextLevel: learnedSkill.xpProximoNivelMaestria,
                    evolution: null
                };

                if (skillDef.evoluciones && learnedSkill.nivelMaestria >= skillDef.evoluciones.nivelMaestriaRequerido) {
                    const nextSkillId = skillDef.evoluciones.siguienteHabilidadId;
                    const nextSkillDef = ALL_SKILLS_MAP[nextSkillId];
                    if (nextSkillDef) {
                        newState.habilidadesAprendidas = newState.habilidadesAprendidas.filter((h: HabilidadAprendida) => h.habilidadId !== skillId);
                        newState.habilidadesAprendidas.push({
                            habilidadId: nextSkillId, nivelMaestria: 1, xpMaestria: 0, xpProximoNivelMaestria: 100,
                        });
                        const equippedIndex = newState.habilidadesEquipadas.findIndex((h: HabilidadAprendida | null) => h?.habilidadId === skillId);
                        if (equippedIndex !== -1) {
                            newState.habilidadesEquipadas[equippedIndex] = { ...newState.habilidadesEquipadas[equippedIndex], habilidadId: nextSkillId };
                        }
                        
                        updateInfo.evolution = nextSkillDef.nombre;
                        notify({ title: "¡Evolución de Habilidad!", description: `${skillDef.nombre} ha evolucionado a ${nextSkillDef.nombre}.` });
                    }
                }
                masteryUpdates.push(updateInfo);
            });
            
            // --- PROCESO DE RECOMPENSAS ---
            newState.xp += rewards.xpGained;
            newState.job.xpJob += rewards.xpJobGained;
            newState.codex += rewards.codexGained;

            if (!newState.logros.includes(LOGROS.PRIMERA_VICTORIA.id)) {
                newState.logros.push(LOGROS.PRIMERA_VICTORIA.id);
            }

            rewards.loot.forEach((item: InventoryItem | EquipmentItem) => {
                if ('stats' in item) {
                    newState.inventario.equipamiento.push(item);
                } else {
                    const existingItem = newState.inventario.consumibles.find((i: InventoryItem) => i.id === item.id) || newState.inventario.materiales.find((i: InventoryItem) => i.id === item.id) || newState.inventario.objetosClave.find((i: InventoryItem) => i.id === item.id);
                    if (existingItem) {
                        existingItem.cantidad += item.cantidad;
                    } else {
                        if (item.id.includes('consumable')) newState.inventario.consumibles.push(item);
                        else if (item.id.includes('material')) newState.inventario.materiales.push(item);
                        else newState.inventario.objetosClave.push(item);
                    }
                }
            });

            // --- PROCESO DE ASCENSO DE NIVEL ---
            const oldCharLevel = newState.nivel;
            while (newState.xp >= newState.xpSiguienteNivel) {
                newState.nivel += 1;
                newState.xp -= newState.xpSiguienteNivel;
                newState.xpSiguienteNivel = Math.floor(newState.xpSiguienteNivel * 1.5);
                newState.puntosDisponibles += 1;
            }
             if (oldCharLevel < newState.nivel) {
                notify({ title: "¡Has subido de nivel!", description: `Has alcanzado el Nivel ${newState.nivel}.` });
            }

            const oldJobLevel = newState.job.nivelJob;
            while (newState.job.xpJob >= newState.job.xpSiguienteNivelJob) {
                newState.job.nivelJob += 1;
                newState.job.xpJob -= newState.job.xpSiguienteNivelJob;
                newState.job.xpSiguienteNivelJob = Math.floor(newState.job.xpSiguienteNivelJob * 1.2);
            }
             if (oldJobLevel < newState.job.nivelJob) {
                notify({ title: "¡Maestría de Job Aumentada!", description: `Tu Nivel de Job de ${newState.clase} ahora es ${newState.job.nivelJob}.` });
            }
        }
        
        updatePersonajeState(() => newState);
        setBattleResult({ result: resultType, rewards: rewards || { xpGained: 0, xpJobGained: 0, codexGained: 0, loot: [] }, masteryUpdates, oldState, newState });
        setIsRewardsOpen(true);
        setIsBattleArenaOpen(false);

    }, [personaje, updatePersonajeState, notify, usedSkills, enemy]);


    const handleSkillExecute = useCallback((skillId: string, targets: (Personaje | Enemy)[]) => {
        const battleLog: BattleLogEntry[] = [];
        const damageEvents: any[] = [];

        if (!personaje) return { damageEvents, battleLog, isBattleOver: false };

        const skillDef = ALL_SKILLS_MAP[skillId];
        if (!skillDef) return { damageEvents, battleLog, isBattleOver: false };
        
        const learnedSkill = personaje.habilidadesAprendidas.find(h => h.habilidadId === skillId);
        const maestriaLevel = learnedSkill ? learnedSkill.nivelMaestria : 1;

        let canAfford = true;
        let finalCost = 0;
        
        const manaCosts = skillDef.maestria.efectosPorNivel.costeMana;
        if(manaCosts && manaCosts.length >= maestriaLevel) {
            finalCost = manaCosts[maestriaLevel - 1];
        }

        updatePersonajeState(p => {
            let p_copy = JSON.parse(JSON.stringify(p));
            if (finalCost > 0 && p_copy.statsDerivadas.manaActual < finalCost) {
                notify({ variant: 'destructive', title: 'Maná Insuficiente' });
                canAfford = false;
            }
            if (skillDef.costeEnergia && p_copy.statsDerivadas.energiaActual < skillDef.costeEnergia) {
                notify({ variant: 'destructive', title: 'Energía Insuficiente' });
                canAfford = false;
            }
            if (!canAfford) return p_copy;

            if (finalCost > 0) p_copy.statsDerivadas.manaActual -= finalCost;
            if (skillDef.costeEnergia) p_copy.statsDerivadas.energiaActual -= skillDef.costeEnergia;
            return p_copy;
        });

        if (!canAfford) return { damageEvents: [], battleLog: [], isBattleOver: false };
        
        if (skillDef.tipo !== 'Pasiva') {
            setUsedSkills(prev => [...new Set([...prev, skillId])]);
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
                            handleBattleEnd('win', enemy.battleRewards);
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
        isRewardsOpen,
        setIsRewardsOpen,
        battleResult,
        handleBattleEnd,
        handleStartBattle,
        handleFleeBattle,
        handleSkillExecute,
        handleItemExecute,
        handleEnemyTurn,
    };
}
