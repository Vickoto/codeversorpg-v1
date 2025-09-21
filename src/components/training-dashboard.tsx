

/**
 * @fileOverview Orquestador de Simulación 18.0: El Golpe de Suerte.
 * Se implementa la lógica para la habilidad Ultimate del Novato y se
 * añade un estado para manejarla en combate.
 */

'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Personaje, EquipmentItem, Habilidad, HabilidadAprendida, Enemy, BattleLogEntry, EquipmentBonuses, Zone, InventoryItem } from '@/lib/types';
import { useAuth } from './auth-provider';
import { Loader2 } from 'lucide-react';
import { useNotification } from '@/hooks/useNotification';
import { recalculateStats } from '@/lib/stats';
import { calculateSkillDamage } from '@/lib/combat';

import { MANNEQUIN_BLUEPRINT } from '@/lib/data/test/personajes/mannequin';
import { NOVICE_SOUL } from '@/lib/data/test/personajes/novice_soul';
import { WARRIOR_SOUL } from '@/lib/data/test/personajes/warrior_soul';
import { MAGE_SOUL } from '@/lib/data/test/personajes/mage_soul';
import { PRIEST_SOUL } from '@/lib/data/test/personajes/priest_soul';
import { RANGER_SOUL } from '@/lib/data/test/personajes/ranger_soul';
import { ASSASSIN_SOUL } from '@/lib/data/test/personajes/assassin_soul';

import { CODEX_NOVATO_PRUEBA, CODEX_GUERRERO_PRUEBA, CODEX_MAGO_PRUEBA, CODEX_SACERDOTE_PRUEBA, CODEX_GUARDABOSQUES_PRUEBA, CODEX_ASESINO_PRUEBA } from '@/lib/data/test/codex_test';
import { ALL_NOVICE_SKILLS } from '@/lib/data/skills/novice';
import { ALL_WARRIOR_SKILLS } from '@/lib/data/skills/warrior';
import { ALL_MAGE_SKILLS } from '@/lib/data/skills/mage';
import { ALL_PRIEST_SKILLS } from '@/lib/data/skills/priest';
import { ALL_RANGER_SKILLS } from '@/lib/data/skills/ranger';
import { ALL_ASSASSIN_SKILLS } from '@/lib/data/skills/assassin';
import { ALL_CLASS_SETS } from '@/lib/data/test/sets';

import { MONSTER_MANNEQUIN } from '@/lib/data/monsters/test/monster_mannequin';
import { INFERNAL_DRAGON_DUMMY } from '@/lib/data/monsters/test/infernal_dragon_dummy';
import { GOBLIN_DUMMY } from '@/lib/data/monsters/test/goblin_dummy';
import { ZONE_DEBUGGING_FIELDS } from '@/lib/data/zones/prologue';

import { Header } from './header';
import { BattleSimulation } from './battle-simulation';


const SOUL_MAP: Record<string, Partial<Personaje>> = {
    [CODEX_NOVATO_PRUEBA.id]: NOVICE_SOUL,
    [CODEX_MAGO_PRUEBA.id]: MAGE_SOUL,
    [CODEX_GUERRERO_PRUEBA.id]: WARRIOR_SOUL,
    [CODEX_SACERDOTE_PRUEBA.id]: PRIEST_SOUL,
    [CODEX_GUARDABOSQUES_PRUEBA.id]: RANGER_SOUL,
    [CODEX_ASESINO_PRUEBA.id]: ASSASSIN_SOUL,
};

const ALL_SKILLS_MAP: Record<string, Habilidad> = [
    ...ALL_NOVICE_SKILLS, ...ALL_WARRIOR_SKILLS, ...ALL_MAGE_SKILLS, 
    ...ALL_PRIEST_SKILLS, ...ALL_RANGER_SKILLS, ...ALL_ASSASSIN_SKILLS
].reduce((acc, skill) => {
    acc[skill.id] = skill;
    return acc;
}, {} as Record<string, Habilidad>);

const ENEMY_SOUL_MAP: Record<string, Enemy> = {
    'goblin': GOBLIN_DUMMY,
    'dragon': INFERNAL_DRAGON_DUMMY,
};


type View = 'class-builder' | 'skill-academy' | 'arena' | 'battle' | 'battle-simulation' | 'equipment' | 'inventory' | 'shop-test' | 'crafting-test' | 'travel';

type TrainingDashboardProps = {
    view?: View;
    activeZone?: Zone | null;
}

export function TrainingDashboard({ view: initialView = 'battle-simulation', activeZone: initialZone = null }: TrainingDashboardProps) {
    const { user } = useAuth();
    const { notify } = useNotification();
    
    const [currentView, setCurrentView] = useState<View>(initialView);
    const [personaje, setPersonaje] = useState<Personaje | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    
    const [battleArenaState, setBattleArenaState] = useState<{
        isActive: boolean;
        playerSnapshot: Personaje | null;
        enemySnapshot: Enemy | null;
        zone: Zone | null;
        battleLog: BattleLogEntry[];
        winner: 'player' | 'enemy' | null;
        isPlayerTurn: boolean;
        isNextAttackCritical: boolean; // Nuevo estado para el Ultimate
    }>({
        isActive: false,
        playerSnapshot: null,
        enemySnapshot: null,
        zone: null,
        battleLog: [],
        winner: null,
        isPlayerTurn: true,
        isNextAttackCritical: false, // Por defecto en false
    });
    
    const [selectedEnemySoul, setSelectedEnemySoul] = useState<Enemy | null>(MONSTER_MANNEQUIN);

    
    const updateCharacter = useCallback((updater: (p: Personaje) => Personaje) => {
        setPersonaje(p => {
            if (!p) return null;
            let p_copy = JSON.parse(JSON.stringify(p));
            if (!p_copy.habilidadesPasivasEquipadas) p_copy.habilidadesPasivasEquipadas = [];
            return updater(p_copy);
        });
    }, []);
    
    const equipmentBonuses = useMemo(() => {
        if (!personaje) return {} as EquipmentBonuses;
        return recalculateStats(personaje).bonuses;
    }, [personaje]);


    useEffect(() => {
        if (user) {
            const soulToPossess = SOUL_MAP[CODEX_NOVATO_PRUEBA.id];
            
            let newCharacterBase: Partial<Personaje> = {
                ...MANNEQUIN_BLUEPRINT,
                ...soulToPossess,
                userId: MANNEQUIN_BLUEPRINT.userId,
                nombre: MANNEQUIN_BLUEPRINT.nombre,
                apodo: MANNEQUIN_BLUEPRINT.apodo,
                inventario: MANNEQUIN_BLUEPRINT.inventario,
                equipo: {
                    ...MANNEQUIN_BLUEPRINT.equipo,
                    codex: CODEX_NOVATO_PRUEBA,
                },
                buildsGuardadas: {},
                habilidadesPasivasEquipadas: [],
            };

            const { stats } = recalculateStats(newCharacterBase as Personaje);
            newCharacterBase.statsDerivadas = stats;
            newCharacterBase.statsDerivadas.hpActual = stats.hpMax;
            
            setPersonaje(newCharacterBase as Personaje);
            setIsLoading(false);
        }
    }, [user]);
    
    const handleClassChange = useCallback((soulCodex: EquipmentItem) => {
        updateCharacter(p => {
            const buildsGuardadas = p.buildsGuardadas;
            const soulToPossess = SOUL_MAP[soulCodex.id];
            if (!soulToPossess) return p;

            let newCharacterBase: Partial<Personaje> = {
                ...p,
                ...soulToPossess,
                buildsGuardadas: buildsGuardadas,
                equipo: { ...p.equipo, codex: soulCodex },
            };
            
            const { stats } = recalculateStats(newCharacterBase as Personaje);
            newCharacterBase.statsDerivadas = stats;
            newCharacterBase.statsDerivadas.hpActual = stats.hpMax;

            notify({ title: `Alma Canalizada: ${newCharacterBase.clase}` });
            
            return newCharacterBase as Personaje;
        });
    }, [updateCharacter, notify]);

    const handleEnemySoulChange = useCallback((soulKey: string) => {
        const enemySoul = ENEMY_SOUL_MAP[soulKey];
        if (enemySoul) {
            setSelectedEnemySoul({ ...enemySoul });
            notify({ title: `Adversario Invocado: ${enemySoul.name}` });
        }
    }, [notify]);

    const handleAttributeIncrease = useCallback((attr: keyof Personaje['atributos'], amount: number) => {
        updateCharacter(p => {
            if (p.puntosDisponibles < amount) {
                notify({ variant: 'destructive', title: 'Puntos Insuficientes' });
                return p;
            }
            p.atributos[attr] += amount;
            p.puntosDisponibles -= amount;
            const { stats } = recalculateStats(p);
            p.statsDerivadas = stats;
            return p;
        });
    }, [updateCharacter, notify]);

    const handleResetAttributes = useCallback(() => {
        updateCharacter(p => {
            const soul = SOUL_MAP[p.equipo.codex!.id];
            if (!soul || !soul.atributos) return p;
            
            const totalPoints = Object.values(p.atributos).reduce((sum, val) => sum + val, 0);
            const basePoints = Object.values(soul.atributos).reduce((sum, val) => sum + val, 0);

            p.puntosDisponibles += (totalPoints - basePoints);
            p.atributos = { ...soul.atributos };
            
            const { stats } = recalculateStats(p);
            p.statsDerivadas = stats;
            notify({ title: 'Atributos Reseteados', description: 'Todos los puntos asignados han sido devueltos.' });
            return p;
        });
    }, [updateCharacter, notify]);

    const handleSaveBuild = useCallback(() => {
        updateCharacter(p => {
            p.buildsGuardadas[p.clase] = {
                nombre: `${p.clase} - ${new Date().toLocaleTimeString()}`,
                puntos: { ...p.atributos }
            };
            notify({ title: 'Build Guardada', description: `La configuración para ${p.clase} ha sido guardada en la memoria de simulación.` });
            return p;
        });
    }, [updateCharacter, notify]);
    
    const handleLoadBuild = useCallback(() => {
        updateCharacter(p => {
            const savedBuild = p.buildsGuardadas[p.clase];
            if (!savedBuild) {
                notify({ variant: 'destructive', title: 'Sin Build Guardada', description: 'No hay una build guardada para esta clase.' });
                return p;
            }
            
            const soul = SOUL_MAP[p.equipo.codex!.id];
            if (!soul || !soul.atributos) return p;

            const totalPointsInBuild = Object.values(savedBuild.puntos).reduce((sum, val) => sum + val, 0);
            const basePoints = Object.values(soul.atributos).reduce((sum, val) => sum + val, 0);
            const requiredPoints = totalPointsInBuild - basePoints;
            
            const currentNonBasePoints = Object.keys(p.atributos).reduce((sum, attrKey) => {
                const key = attrKey as keyof Personaje['atributos'];
                return sum + (p.atributos[key] - (soul.atributos?.[key] || 0));
            }, 0);
            const availablePoints = p.puntosDisponibles + currentNonBasePoints;
            
            if (availablePoints < requiredPoints) {
                notify({ variant: 'destructive', title: 'Puntos Insuficientes', description: 'No tienes suficientes puntos para cargar esta build.' });
                return p;
            }
            
            p.puntosDisponibles = availablePoints - requiredPoints;
            p.atributos = { ...savedBuild.puntos };
            const { stats } = recalculateStats(p);
            p.statsDerivadas = stats;
            notify({ title: 'Build Cargada', description: 'Los atributos han sido reasignados.' });
            return p;
        });
    }, [updateCharacter, notify]);

    const handleLearnSkill = useCallback((skill: Habilidad, choiceLevel: number) => {
        updateCharacter(p => {
            p.habilidadesAprendidas.push({ habilidadId: skill.id, nivelMaestria: 1 });
            if (skill.tipo === 'Pasiva') p.habilidadesPasivasEquipadas.push({ habilidadId: skill.id, nivelMaestria: 1 });
            const { stats } = recalculateStats(p);
            p.statsDerivadas = stats;
            notify({ title: `Habilidad Aprendida: ${skill.nombre}` });
            return p;
        });
    }, [updateCharacter, notify]);

    const handleUpgradeSkill = useCallback((skillId: string, amount: number) => {
        updateCharacter(p => {
            const skillInfo = ALL_SKILLS_MAP[skillId];
            const learnedSkill = p.habilidadesAprendidas.find(s => s.habilidadId === skillId);
            if (!skillInfo || !learnedSkill) return p;

            let totalCost = 0;
            let finalLevel = learnedSkill.nivelMaestria;
            const maxLevel = skillInfo.maestria.efectosPorNivel.valor?.length || 1;

            for (let i = 0; i < amount; i++) {
                if (finalLevel >= maxLevel) break;
                const costForNext = skillInfo.maestria.costeMejora[finalLevel - 1] ?? Infinity;
                if (p.job.puntosJob < totalCost + costForNext) break;
                totalCost += costForNext;
                finalLevel++;
            }

            if (finalLevel === learnedSkill.nivelMaestria) {
                notify({ variant: 'destructive', title: 'Mejora Fallida', description: 'Puntos de Job insuficientes o nivel máximo alcanzado.' });
                return p;
            }

            p.job.puntosJob -= totalCost;
            learnedSkill.nivelMaestria = finalLevel;

            if (skillInfo.tipo === 'Pasiva') {
                const passiveEquipped = p.habilidadesPasivasEquipadas.find(s => s.habilidadId === skillId);
                if (passiveEquipped) passiveEquipped.nivelMaestria = learnedSkill.nivelMaestria;
            }

            const { stats } = recalculateStats(p);
            p.statsDerivadas = stats;
            notify({ title: `Habilidad Mejorada: ${skillInfo.nombre} (Nv. ${learnedSkill.nivelMaestria})` });
            return p;
        });
    }, [updateCharacter, notify]);

    const handleDowngradeSkill = useCallback((skillId: string) => {
        updateCharacter(p => {
            const skillInfo = ALL_SKILLS_MAP[skillId];
            const learnedSkill = p.habilidadesAprendidas.find(s => s.habilidadId === skillId);
            if (!skillInfo || !learnedSkill || learnedSkill.nivelMaestria <= 1) return p;

            const costToRefund = skillInfo.maestria.costeMejora[learnedSkill.nivelMaestria - 2];
            p.job.puntosJob += costToRefund;
            learnedSkill.nivelMaestria--;
            
            if (skillInfo.tipo === 'Pasiva') {
                const passiveEquipped = p.habilidadesPasivasEquipadas.find(s => s.habilidadId === skillId);
                if (passiveEquipped) passiveEquipped.nivelMaestria = learnedSkill.nivelMaestria;
            }

            const { stats } = recalculateStats(p);
            p.statsDerivadas = stats;
            notify({ title: `Mejora Revertida: ${skillInfo.nombre}`, description: `Has recuperado ${costToRefund} PJ.` });
            return p;
        });
    }, [updateCharacter, notify]);
    
    const handleForgetSkill = useCallback((skillId: string, choiceLevel: number) => {
         updateCharacter(p => {
            const skillInfo = ALL_SKILLS_MAP[skillId];
            const learnedSkill = p.habilidadesAprendidas.find(s => s.habilidadId === skillId);
            if (!skillInfo || !learnedSkill) return p;

            let pointsRefunded = 0;
            for(let i=0; i < learnedSkill.nivelMaestria -1; i++) pointsRefunded += skillInfo.maestria.costeMejora[i];
            p.job.puntosJob += pointsRefunded;
            
            p.habilidadesAprendidas = p.habilidadesAprendidas.filter(s => s.habilidadId !== skillId);
            p.habilidadesPasivasEquipadas = p.habilidadesPasivasEquipadas.filter(s => s.habilidadId !== skillId);
            p.habilidadesEquipadas = p.habilidadesEquipadas.map(s => s?.habilidadId === skillId ? null : s);

            const { stats } = recalculateStats(p);
            p.statsDerivadas = stats;
            notify({ title: `Habilidad Olvidada: ${skillInfo.nombre}`, description: `Has recuperado ${pointsRefunded} PJ.` });
            return p;
         });
    }, [updateCharacter, notify]);

    const handleEquipSkill = useCallback((skillToEquip: HabilidadAprendida, slot: number) => {
        updateCharacter(p => {
            p.habilidadesEquipadas = p.habilidadesEquipadas.map(s => s?.habilidadId === skillToEquip.habilidadId ? null : s);
            p.habilidadesEquipadas[slot] = skillToEquip;
            const skillInfo = ALL_SKILLS_MAP[skillToEquip.habilidadId];
            notify({ title: `Habilidad Equipada: ${skillInfo.nombre}` });
            return p;
        });
    }, [updateCharacter, notify]);

    const handleUnequipSkill = useCallback((slot: number) => {
        updateCharacter(p => {
            if (!p.habilidadesEquipadas[slot]) return p;
            const skillInfo = ALL_SKILLS_MAP[p.habilidadesEquipadas[slot]!.habilidadId];
            p.habilidadesEquipadas[slot] = null;
            notify({ title: `Habilidad Desequipada: ${skillInfo.nombre}` });
            return p;
        });
    }, [updateCharacter, notify]);

    const handleEquipItem = useCallback((itemToEquip: EquipmentItem) => {
        updateCharacter(p => {
            const slot = itemToEquip.type as keyof Personaje['equipo'];
            const itemIndex = p.inventario.equipamiento.findIndex(i => i.id === itemToEquip.id);
            if (itemIndex > -1) p.inventario.equipamiento.splice(itemIndex, 1);
            const currentItem = p.equipo[slot];
            if (currentItem) p.inventario.equipamiento.push(currentItem);
            p.equipo[slot] = itemToEquip;

            if (itemToEquip.type === 'armaDosManos') {
                if (p.equipo.arma) { p.inventario.equipamiento.push(p.equipo.arma); p.equipo.arma = null; }
                if (p.equipo.escudo) { p.inventario.equipamiento.push(p.equipo.escudo); p.equipo.escudo = null; }
            } else if (itemToEquip.type === 'arma' || itemToEquip.type === 'escudo') {
                if (p.equipo.armaDosManos) {
                    notify({ title: "Arma a dos manos guardada", description: `Se guardó ${p.equipo.armaDosManos.nombre} en la reserva.` });
                    p.inventario.equipamiento.push(p.equipo.armaDosManos);
                    p.equipo.armaDosManos = null;
                }
            }

            const { stats } = recalculateStats(p);
            p.statsDerivadas = stats;
            notify({ title: 'Objeto Equipado', description: `${itemToEquip.nombre} equipado.` });
            return p;
        });
    }, [updateCharacter, notify]);

    const handleUnequipItem = useCallback((slot: keyof Personaje['equipo']) => {
        updateCharacter(p => {
            const item = p.equipo[slot];
            if (item) {
                p.equipo[slot] = null;
                p.inventario.equipamiento.push(item);
                notify({ title: 'Objeto Desequipado', description: `${item.nombre} movido a la bolsa.` });
                const { stats } = recalculateStats(p);
                p.statsDerivadas = stats;
            }
            return p;
        });
    }, [updateCharacter, notify]);

    const handleCheatGiveSet = useCallback((set: EquipmentItem[]) => {
        updateCharacter(p => {
            if (!set) {
                notify({ variant: 'destructive', title: 'Error', description: 'No se encontró un set para esta clase.' });
                return p;
            }
            const possessedItemIds = new Set(p.inventario.equipamiento.map(item => item.id));
            const newItems = set.filter((setItem: EquipmentItem) => !possessedItemIds.has(setItem.id));
            p.inventario.equipamiento.push(...JSON.parse(JSON.stringify(newItems)));
            notify({ title: `¡Arsenal Recibido!`, description: `Se ha añadido un set de ${p.clase} a tu bolsa.` });
            return p;
        });
    }, [updateCharacter, notify]);
    
    const addBattleLog = useCallback((message: string) => {
        setBattleArenaState(prev => ({...prev, battleLog: [{ id: crypto.randomUUID(), message }, ...prev.battleLog]}));
    }, []);

    const handleEnemyTurn = useCallback(() => {
        setTimeout(() => {
            if (document.hidden) return;
            setBattleArenaState(s => {
                if (!s.enemySnapshot || !s.playerSnapshot || s.winner) return s;
                
                const enemyDamage = 15; // Placeholder
                const newPlayerHp = Math.max(0, s.playerSnapshot.statsDerivadas.hpActual - enemyDamage);
                const finalPlayerSnapshot = { ...s.playerSnapshot, statsDerivadas: { ...s.playerSnapshot.statsDerivadas, hpActual: newPlayerHp } };
                const finalLog = [{ id: crypto.randomUUID(), message: `${s.enemySnapshot.name} contraataca e inflige ${enemyDamage} de daño a ${s.playerSnapshot.nombre}.` }, ...s.battleLog];

                if (newPlayerHp <= 0) {
                    return { ...s, playerSnapshot: finalPlayerSnapshot, battleLog: [{ id: crypto.randomUUID(), message: `${s.playerSnapshot.nombre} ha sido derrotado.` }, ...finalLog], winner: 'enemy' };
                }
                return { ...s, playerSnapshot: finalPlayerSnapshot, battleLog: finalLog, isPlayerTurn: true };
            });
        }, 1500);
    }, []);

    const handleUseItem = useCallback((item: InventoryItem) => {
        setBattleArenaState(prev => {
            if (!prev.playerSnapshot || !prev.isPlayerTurn || prev.winner) return prev;
            
            let player = JSON.parse(JSON.stringify(prev.playerSnapshot));
            const itemIndex = player.inventario.consumibles.findIndex((i: InventoryItem) => i.id === item.id);
            if (itemIndex === -1) return prev;

            const itemInInventory = player.inventario.consumibles[itemIndex];
            if(itemInInventory.cantidad <= 0) return prev;

            let logMessage = "";
            let amount = 0;
            let isCritical = prev.isNextAttackCritical;
            
            if (item.id.includes('hp-potion')) {
                if (player.statsDerivadas.hpActual < player.statsDerivadas.hpMax) {
                    amount = 30;
                    if(isCritical) amount *= 2;
                    player.statsDerivadas.hpActual = Math.min(player.statsDerivadas.hpMax, player.statsDerivadas.hpActual + amount);
                    logMessage = `${player.nombre} usa ${item.nombre} y recupera ${amount} HP${isCritical ? ' (¡CURACIÓN CRÍTICA!)' : ''}.`;
                    itemInInventory.cantidad--;
                } else {
                    logMessage = `${player.nombre} intenta usar ${item.nombre}, pero su HP ya está al máximo.`;
                }
            }
            
            const newLog = [{ id: crypto.randomUUID(), message: logMessage }, ...prev.battleLog];
            const newPlayerSnapshot = { ...player };
            
            newPlayerSnapshot.inventario.consumibles = newPlayerSnapshot.inventario.consumibles.filter((i: InventoryItem) => i.cantidad > 0);

            const nextState = { ...prev, playerSnapshot: newPlayerSnapshot, battleLog: newLog, isPlayerTurn: false, isNextAttackCritical: false };
    
            handleEnemyTurn();
    
            return nextState;
        });
    }, [handleEnemyTurn]);

    
    const handlePlayerAttack = useCallback((skillId?: string) => {
        if (!battleArenaState.isPlayerTurn || battleArenaState.winner) return;

        const skillInfo = skillId ? ALL_SKILLS_MAP[skillId] : null;

        if (skillInfo?.tipo === 'Ultimate' && skillId === 'skill-novice-ultimate-lucky-strike') {
            setBattleArenaState(prev => {
                const logMessage = `${prev.playerSnapshot!.nombre} usa ${skillInfo.nombre}, ¡concentrando toda su suerte para la próxima acción!`;
                return { ...prev, isNextAttackCritical: true, battleLog: [{ id: crypto.randomUUID(), message: logMessage }, ...prev.battleLog] };
            });
            // No pasamos el turno, permitimos otra acción.
            return;
        }

        setBattleArenaState(prev => {
            if (!prev.playerSnapshot || !prev.enemySnapshot) return prev;

            const playerBonuses = recalculateStats(prev.playerSnapshot).bonuses;
            let logMessage = '';
            let newEnemyHp = prev.enemySnapshot.hp;
            let newPlayerHp = prev.playerSnapshot.statsDerivadas.hpActual;
            let damageString = "damage-min";
            let isCritical = prev.isNextAttackCritical;
            let damage = {min: 0, max: 0};

            if (skillInfo) {
                const learnedSkill = prev.playerSnapshot.habilidadesAprendidas.find(s => s.habilidadId === skillId);
                damage = calculateSkillDamage(prev.playerSnapshot, skillInfo, learnedSkill, playerBonuses);
            } else {
                damage = { 
                    min: prev.playerSnapshot.statsDerivadas.ataqueFisicoMin, 
                    max: prev.playerSnapshot.statsDerivadas.ataqueFisicoMax 
                };
            }

            const roll = Math.random();
            let finalDamage = damage.min;
            if (roll > 0.85 || isCritical) {
                finalDamage = damage.max;
                damageString = 'damage-crit';
            } else if (roll > 0.6) {
                finalDamage = damage.max;
                damageString = 'damage-max';
            }
            
            if (skillInfo) {
                if (skillInfo.tipo.includes('Daño')) {
                    newEnemyHp = Math.max(0, newEnemyHp - finalDamage);
                    logMessage = `${prev.playerSnapshot.nombre} usa ${skillInfo.nombre} e inflige ${finalDamage} de daño ${damageString === 'damage-crit' ? ' (¡CRÍTICO!)' : ''} a ${prev.enemySnapshot.name}.`;
                } else if (skillInfo.tipo === 'Curación') {
                    if (isCritical) finalDamage *= 2;
                    newPlayerHp = Math.min(prev.playerSnapshot.statsDerivadas.hpMax, newPlayerHp + finalDamage);
                    logMessage = `${prev.playerSnapshot.nombre} usa ${skillInfo.nombre} y recupera ${finalDamage} HP${isCritical ? ' (¡CURACIÓN CRÍTICA!)' : ''}.`;
                } else {
                    logMessage = `${prev.playerSnapshot.nombre} usa ${skillInfo.nombre}, pero no tiene efecto en esta simulación.`;
                }
            } else {
                newEnemyHp = Math.max(0, prev.enemySnapshot.hp - finalDamage);
                logMessage = `${prev.playerSnapshot.nombre} ataca e inflige ${finalDamage} de daño ${damageString === 'damage-crit' ? ' (¡CRÍTICO!)' : ''} a ${prev.enemySnapshot.name}.`;
            }

            const newLog = [{ id: crypto.randomUUID(), message: logMessage }, ...prev.battleLog];
            const newEnemySnapshot = { ...prev.enemySnapshot, hp: newEnemyHp };
            const newPlayerSnapshot = { ...prev.playerSnapshot, statsDerivadas: { ...prev.playerSnapshot.statsDerivadas, hpActual: newPlayerHp } };

            if (newEnemyHp <= 0) {
                return { ...prev, playerSnapshot: newPlayerSnapshot, enemySnapshot: newEnemySnapshot, battleLog: [{ id: crypto.randomUUID(), message: `${prev.enemySnapshot.name} ha sido derrotado.` }, ...newLog], winner: 'player', isNextAttackCritical: false };
            }

            const nextState = { ...prev, playerSnapshot: newPlayerSnapshot, enemySnapshot: newEnemySnapshot, battleLog: newLog, isPlayerTurn: false, isNextAttackCritical: false };

            handleEnemyTurn();
            return nextState;
        });
    }, [handleEnemyTurn, battleArenaState.isPlayerTurn, battleArenaState.winner]);

    const handleRestartBattle = useCallback(() => {
        setBattleArenaState(prev => {
            if (!prev.playerSnapshot || !prev.enemySnapshot) return prev;
            return {
                ...prev,
                playerSnapshot: {
                    ...prev.playerSnapshot,
                    statsDerivadas: { ...prev.playerSnapshot.statsDerivadas, hpActual: prev.playerSnapshot.statsDerivadas.hpMax }
                },
                enemySnapshot: { ...prev.enemySnapshot, hp: prev.enemySnapshot.maxHp },
                battleLog: [{ id: crypto.randomUUID(), message: 'La batalla se ha reiniciado.'}],
                winner: null,
                isPlayerTurn: true,
                isNextAttackCritical: false,
            }
        });
    }, []);

    const handleStartBattle = useCallback(() => {
        if (!personaje || !selectedEnemySoul || selectedEnemySoul.id === MONSTER_MANNEQUIN.id) {
            notify({ variant: 'destructive', title: 'Configuración Incompleta', description: 'Debes seleccionar un alma para el adversario antes de combatir.' });
            return;
        }

        const playerClone = JSON.parse(JSON.stringify(personaje));
        playerClone.statsDerivadas.hpActual = playerClone.statsDerivadas.hpMax;

        const enemyClone = JSON.parse(JSON.stringify(selectedEnemySoul));
        enemyClone.hp = enemyClone.maxHp;

        setBattleArenaState({
            isActive: true,
            playerSnapshot: playerClone,
            enemySnapshot: enemyClone,
            zone: ZONE_DEBUGGING_FIELDS,
            battleLog: [{ id: crypto.randomUUID(), message: `¡Comienza la batalla contra ${enemyClone.name}!` }],
            winner: null,
            isPlayerTurn: true,
            isNextAttackCritical: false,
        });

    }, [personaje, selectedEnemySoul, notify]);
    
    const handleReturnToPreparation = useCallback(() => {
        setBattleArenaState(prev => ({ ...prev, isActive: false }));
    }, []);

     const handleFlee = useCallback(() => {
        addBattleLog(`${personaje?.nombre} ha huido de la batalla.`);
        handleReturnToPreparation();
        notify({ title: 'Retirada Táctica', description: 'Has huido del combate.'});
    }, [personaje?.nombre, addBattleLog, handleReturnToPreparation, notify]);
    
    if (isLoading || !personaje) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
                <p className="mt-4 text-lg">Invocando Maniquí de Simulación...</p>
            </div>
        );
    }

    return (
        <div className="w-full h-screen flex flex-col">
            <Header personaje={personaje} onNameChange={()=>{}} onApodoChange={()=>{}} onAvatarChange={()=>{}} onBannerChange={()=>{}} isTrainingMode={true} />
            <main className="container mx-auto p-4 md:p-8 flex-grow">
                <BattleSimulation 
                    personaje={personaje}
                    selectedEnemy={selectedEnemySoul}
                    equipmentBonuses={equipmentBonuses}
                    onClassChange={handleClassChange}
                    onEnemySoulChange={handleEnemySoulChange}
                    onLearnSkill={handleLearnSkill}
                    onUpgradeSkill={handleUpgradeSkill}
                    onDowngradeSkill={handleDowngradeSkill}
                    onForgetSkill={handleForgetSkill}
                    onEquipSkill={handleEquipSkill}
                    onUnequipSkill={handleUnequipSkill}
                    onAttributeIncrease={handleAttributeIncrease}
                    onResetAttributes={handleResetAttributes}
                    onSaveBuild={handleSaveBuild}
                    onLoadBuild={handleLoadBuild}
                    onEquipItem={handleEquipItem}
                    onUnequipItem={handleUnequipItem}
                    onCheatGiveSet={handleCheatGiveSet}
                    onStartBattle={handleStartBattle}
                    battleState={battleArenaState}
                    onPlayerAttack={handlePlayerAttack}
                    onUseItem={handleUseItem}
                    onFlee={handleFlee}
                    onRestartBattle={handleRestartBattle}
                    onReturnToPreparation={handleReturnToPreparation}
                />
            </main>
        </div>
    );
}
