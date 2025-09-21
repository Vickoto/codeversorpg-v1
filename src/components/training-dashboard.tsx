
/**
 * @fileOverview Orquestador de Simulación 20.1: El Núcleo de la Batalla
 * Se refina la comunicación con `BattleScene` y se asegura que `damageEvents`
 * se inicialice correctamente para prevenir errores de nulidad.
 */

'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Personaje, EquipmentItem, Habilidad, HabilidadAprendida, Enemy, BattleLogEntry, EquipmentBonuses, Zone, InventoryItem, DamageType } from '@/lib/types';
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
import { BattleArena } from './battle-arena';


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
    
    const [damageEvents, setDamageEvents] = useState<{ id: string; amount: number; type: DamageType; isPlayerTarget: boolean }[]>([]);

    const [battleArenaState, setBattleArenaState] = useState<{
        isActive: boolean;
        playerSnapshot: Personaje | null;
        enemySnapshot: Enemy | null;
        zone: Zone | null;
        battleLog: BattleLogEntry[];
        winner: 'player' | 'enemy' | null;
        isPlayerTurn: boolean;
        isNextAttackCritical: boolean;
    }>({
        isActive: true, // Empezamos directamente en batalla
        playerSnapshot: null,
        enemySnapshot: null,
        zone: null,
        battleLog: [],
        winner: null,
        isPlayerTurn: true,
        isNextAttackCritical: false,
    });
    
    const [selectedEnemySoul, setSelectedEnemySoul] = useState<Enemy | null>(GOBLIN_DUMMY);

    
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

            // Iniciar la batalla inmediatamente
            const playerClone = JSON.parse(JSON.stringify(newCharacterBase));
            const enemyClone = JSON.parse(JSON.stringify(GOBLIN_DUMMY));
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

            setIsLoading(false);
        }
    }, [user]);
    
    const addBattleLog = useCallback((message: string) => {
        setBattleArenaState(prev => ({...prev, battleLog: [{ id: crypto.randomUUID(), message }, ...prev.battleLog]}));
    }, []);

    const addDamageEvent = useCallback((amount: number, type: DamageType, isPlayerTarget: boolean) => {
        const id = crypto.randomUUID();
        setDamageEvents(prev => [...prev, {id, amount, type, isPlayerTarget}]);
        setTimeout(() => setDamageEvents(prev => prev.filter(e => e.id !== id)), 2000);
    }, []);

    const handleEnemyTurn = useCallback(() => {
        setTimeout(() => {
            if (document.hidden) return;
            setBattleArenaState(s => {
                if (!s.enemySnapshot || !s.playerSnapshot || s.winner) return s;
                
                const enemyDamage = 15; // Placeholder
                const newPlayerHp = Math.max(0, s.playerSnapshot.statsDerivadas.hpActual - enemyDamage);
                
                addDamageEvent(enemyDamage, 'damage-min', true);

                const finalPlayerSnapshot = { ...s.playerSnapshot, statsDerivadas: { ...s.playerSnapshot.statsDerivadas, hpActual: newPlayerHp } };
                const finalLog = [{ id: crypto.randomUUID(), message: `${s.enemySnapshot.name} contraataca e inflige ${enemyDamage} de daño a ${s.playerSnapshot.nombre}.` }, ...s.battleLog];

                if (newPlayerHp <= 0) {
                    return { ...s, playerSnapshot: finalPlayerSnapshot, battleLog: [{ id: crypto.randomUUID(), message: `${s.playerSnapshot.nombre} ha sido derrotado.` }, ...finalLog], winner: 'enemy' };
                }
                return { ...s, playerSnapshot: finalPlayerSnapshot, battleLog: finalLog, isPlayerTurn: true };
            });
        }, 1500);
    }, [addDamageEvent]);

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
                    addDamageEvent(amount, isCritical ? 'heal-crit' : 'heal', true);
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
    }, [handleEnemyTurn, addDamageEvent]);

    
    const handlePlayerAttack = useCallback((skillId?: string) => {
        if (!battleArenaState.isPlayerTurn || battleArenaState.winner) return;

        const skillInfo = skillId ? ALL_SKILLS_MAP[skillId] : null;

        if (skillInfo?.tipo === 'Ultimate' && skillId === 'skill-novice-ultimate-lucky-strike') {
            setBattleArenaState(prev => {
                if (!prev.playerSnapshot) return prev;
                const logMessage = `${prev.playerSnapshot.nombre} usa ${skillInfo.nombre}, ¡concentrando toda su suerte para la próxima acción!`;
                return { ...prev, isNextAttackCritical: true, battleLog: [{ id: crypto.randomUUID(), message: logMessage }, ...prev.battleLog], isPlayerTurn: true };
            });
            return;
        }

        setBattleArenaState(prev => {
            if (!prev.playerSnapshot || !prev.enemySnapshot) return prev;

            const playerBonuses = recalculateStats(prev.playerSnapshot).bonuses;
            let logMessage = '';
            let newEnemyHp = prev.enemySnapshot.hp;
            let newPlayerHp = prev.playerSnapshot.statsDerivadas.hpActual;
            let damageString: DamageType = "damage-min";
            let isCritical = prev.isNextAttackCritical;
            let damage = {min: 0, max: 0};

            const learnedSkill = skillId ? prev.playerSnapshot.habilidadesAprendidas.find(s => s.habilidadId === skillId) : undefined;
            if (skillInfo) {
                damage = calculateSkillDamage(prev.playerSnapshot, skillInfo, learnedSkill, playerBonuses);
            } else {
                damage = { 
                    min: prev.playerSnapshot.statsDerivadas.ataqueFisicoMin, 
                    max: prev.playerSnapshot.statsDerivadas.ataqueFisicoMax 
                };
            }

            const roll = Math.random();
            let finalDamage = damage.min;
            if (isCritical || roll > 0.85) {
                finalDamage = damage.max;
                damageString = 'damage-crit';
                isCritical = true;
            } else if (roll > 0.6) {
                finalDamage = damage.max;
                damageString = 'damage-max';
            }
            
            if (skillInfo) {
                if (skillInfo.tipo.includes('Daño')) {
                    newEnemyHp = Math.max(0, newEnemyHp - finalDamage);
                    logMessage = `${prev.playerSnapshot.nombre} usa ${skillInfo.nombre} e inflige ${finalDamage} de daño ${isCritical ? ' (¡CRÍTICO!)' : ''} a ${prev.enemySnapshot.name}.`;
                    addDamageEvent(finalDamage, damageString, false);
                } else if (skillInfo.tipo === 'Curación') {
                    if (isCritical) finalDamage *= 2;
                    newPlayerHp = Math.min(prev.playerSnapshot.statsDerivadas.hpMax, newPlayerHp + finalDamage);
                    logMessage = `${prev.playerSnapshot.nombre} usa ${skillInfo.nombre} y recupera ${finalDamage} HP${isCritical ? ' (¡CURACIÓN CRÍTICA!)' : ''}.`;
                    addDamageEvent(finalDamage, isCritical ? 'heal-crit' : 'heal', true);
                } else {
                    logMessage = `${prev.playerSnapshot.nombre} usa ${skillInfo.nombre}, pero no tiene efecto en esta simulación.`;
                }
            } else {
                newEnemyHp = Math.max(0, prev.enemySnapshot.hp - finalDamage);
                logMessage = `${prev.playerSnapshot.nombre} ataca e inflige ${finalDamage} de daño ${isCritical ? ' (¡CRÍTICO!)' : ''} a ${prev.enemySnapshot.name}.`;
                addDamageEvent(finalDamage, damageString, false);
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
    }, [handleEnemyTurn, battleArenaState.isPlayerTurn, battleArenaState.winner, addDamageEvent]);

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

    const handleReturnToPreparation = useCallback(() => {
        handleRestartBattle();
    }, [handleRestartBattle]);

     const handleFlee = useCallback(() => {
        addBattleLog(`${personaje?.nombre} ha huido de la batalla.`);
        handleReturnToPreparation();
        notify({ title: 'Retirada Táctica', description: 'Has huido del combate.'});
    }, [personaje?.nombre, addBattleLog, handleReturnToPreparation, notify]);
    
    if (isLoading || !personaje || !battleArenaState.playerSnapshot || !battleArenaState.enemySnapshot) {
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
            <main className="container mx-auto p-4 md:p-8 flex-grow flex items-center justify-center">
                 <BattleArena 
                    personaje={battleArenaState.playerSnapshot}
                    enemy={battleArenaState.enemySnapshot}
                    zone={battleArenaState.zone!}
                    isPlayerTurn={battleArenaState.isPlayerTurn}
                    battleLog={battleArenaState.battleLog}
                    winner={battleArenaState.winner}
                    damageEvents={damageEvents}
                    onPlayerAttack={handlePlayerAttack}
                    onUseItem={handleUseItem}
                    onFlee={handleFlee}
                    onReturnToHub={handleReturnToPreparation}
                    onRestartBattle={handleRestartBattle}
                />
            </main>
        </div>
    );
}
