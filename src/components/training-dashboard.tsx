/**
 * @fileOverview Orquestador de Simulación 10.0: El Crisol Unificado.
 * Este componente ahora gestiona todas las vistas de simulación y la lógica
 * de modificación del personaje, permitiendo un ciclo de pruebas completo y fluido.
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Personaje, EquipmentItem, Habilidad, HabilidadAprendida, Enemy, BattleLogEntry } from '@/lib/types';
import { useAuth } from './auth-provider';
import { Loader2 } from 'lucide-react';
import { useNotification } from '@/hooks/useNotification';
import { recalculateStats } from '@/lib/stats';

import { NOVICE_TEST_BLUEPRINT } from '@/lib/data/test/personajes/novice_test';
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


import { Header } from './header';
import { ClassBuilder } from './class-builder';
import { SkillAcademy } from './skill-academy';
import { AdvancedBattleArena } from './advanced-battle-arena';
import { BattleArena } from './battle-arena';

const SOUL_MAP: Record<string, Partial<Personaje>> = {
    [CODEX_NOVATO_PRUEBA.id]: NOVICE_TEST_BLUEPRINT,
    [CODEX_MAGO_PRUEBA.id]: MAGE_SOUL,
    [CODEX_GUERRERO_PRUEBA.id]: WARRIOR_SOUL,
    [CODEX_SACERDOTE_PRUEBA.id]: PRIEST_SOUL,
    [CODEX_GUARDABOSQUES_PRUEBA.id]: RANGER_SOUL,
    [CODEX_ASESINO_PRUEBA.id]: ASSASSIN_SOUL,
};

const ALL_SKILLS_MAP = [...ALL_NOVICE_SKILLS, ...ALL_WARRIOR_SKILLS, ...ALL_MAGE_SKILLS, ...ALL_PRIEST_SKILLS, ...ALL_RANGER_SKILLS, ...ALL_ASSASSIN_SKILLS].reduce((acc, skill) => {
    acc[skill.id] = skill;
    return acc;
}, {} as Record<string, Habilidad>);


type View = 'arena' | 'class-builder' | 'skill-academy' | 'battle';

export function TrainingDashboard() {
    const { user } = useAuth();
    const { notify } = useNotification();
    
    const [currentView, setCurrentView] = useState<View>('arena');
    const [personaje, setPersonaje] = useState<Personaje | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    
    // Estado de la batalla
    const [activeEnemy, setActiveEnemy] = useState<Enemy | null>(null);
    const [battleLog, setBattleLog] = useState<BattleLogEntry[]>([]);
    const [winner, setWinner] = useState<'player' | 'enemy' | null>(null);
    const [isPlayerTurn, setIsPlayerTurn] = useState(true);
    const [personajeEnBatalla, setPersonajeEnBatalla] = useState<Personaje | null>(null);

    useEffect(() => {
        if (user) {
            setPersonaje(JSON.parse(JSON.stringify(NOVICE_TEST_BLUEPRINT)));
            setIsLoading(false);
        }
    }, [user]);

    const updateCharacter = useCallback((updater: (p: Personaje) => Personaje) => {
        setPersonaje(p => p ? updater(JSON.parse(JSON.stringify(p))) : null);
    }, []);
    
    const handleClassChange = useCallback((soulCodex: EquipmentItem) => {
        const soulToPossess = SOUL_MAP[soulCodex.id];
        if (!soulToPossess) return;

        updateCharacter(p => {
            const buildsGuardadas = p.buildsGuardadas;
            const newCharacterBase = { ...p, ...soulToPossess, equipo: { ...p.equipo, codex: soulCodex } };
            newCharacterBase.buildsGuardadas = buildsGuardadas;
            const { stats } = recalculateStats(newCharacterBase as Personaje);
            newCharacterBase.statsDerivadas = stats;
            notify({ title: `Alma Canalizada: ${newCharacterBase.clase}` });
            return newCharacterBase as Personaje;
        });
    }, [updateCharacter, notify]);

    const handleAttributeIncrease = useCallback((attr: keyof Personaje['atributos']) => {
        updateCharacter(p => {
            if (p.puntosDisponibles <= 0) return p;
            p.atributos[attr]++;
            p.puntosDisponibles--;
            const { stats } = recalculateStats(p);
            p.statsDerivadas = stats;
            return p;
        });
    }, [updateCharacter]);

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
            const totalPointsInBuild = Object.values(savedBuild.puntos).reduce((sum, val) => sum + val, 0);
            const soul = SOUL_MAP[p.equipo.codex!.id];
            if (!soul || !soul.atributos) return p;
            const basePoints = Object.values(soul.atributos).reduce((sum, val) => sum + val, 0);
            const requiredPoints = totalPointsInBuild - basePoints;
            const currentTotalPoints = Object.values(p.atributos).reduce((sum, val) => sum + val, 0);
            const availablePoints = p.puntosDisponibles + (currentTotalPoints - basePoints);
            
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

    const handleUpgradeSkill = useCallback((skillId: string) => {
        updateCharacter(p => {
            const skillInfo = ALL_SKILLS_MAP[skillId];
            const learnedSkill = p.habilidadesAprendidas.find(s => s.habilidadId === skillId);
            if (!skillInfo || !learnedSkill) return p;

            const cost = skillInfo.maestria.costeMejora[learnedSkill.nivelMaestria - 1] ?? Infinity;
            const maxLevel = skillInfo.maestria.efectosPorNivel.valor?.length || 1;

            if (learnedSkill.nivelMaestria >= maxLevel || p.job.puntosJob < cost) return p;

            p.job.puntosJob -= cost;
            learnedSkill.nivelMaestria++;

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
            for(let i=0; i < learnedSkill.nivelMaestria -1; i++){
                pointsRefunded += skillInfo.maestria.costeMejora[i];
            }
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
    
    const addBattleLog = useCallback((message: string) => {
        setBattleLog(prev => [{ id: crypto.randomUUID(), message }, ...prev]);
    }, []);

    const handlePlayerAttack = () => {
        if (!isPlayerTurn || !activeEnemy || !personajeEnBatalla) return;
        
        const playerDamage = Math.floor(Math.random() * (personajeEnBatalla.statsDerivadas.ataqueFisicoMax - personajeEnBatalla.statsDerivadas.ataqueFisicoMin + 1)) + personajeEnBatalla.statsDerivadas.ataqueFisicoMin;
        const newEnemyHp = Math.max(0, activeEnemy.hp - playerDamage);
        addBattleLog(`${personajeEnBatalla.nombre} ataca. ¡Infliges ${playerDamage} de daño!`);
        setActiveEnemy({ ...activeEnemy, hp: newEnemyHp });
        
        if (newEnemyHp === 0) {
            setWinner('player');
            addBattleLog(`${activeEnemy.name} ha sido derrotado.`);
            return;
        }

        setIsPlayerTurn(false);
        setTimeout(handleEnemyTurn, 1000);
    };
    
    const handlePlayerSkill = (habilidad: Habilidad) => {
        addBattleLog(`${personajeEnBatalla?.nombre} usa ${habilidad.nombre}!`);
        setIsPlayerTurn(false);
        setTimeout(handleEnemyTurn, 1000);
    };

    const handleEnemyTurn = () => {
        if (!activeEnemy || !personajeEnBatalla) return;
        const enemyDamage = 10; 
        const newPlayerHp = Math.max(0, personajeEnBatalla.statsDerivadas.hpActual - enemyDamage);
        addBattleLog(`${activeEnemy.name} te ataca. Recibes ${enemyDamage} de daño.`);
        
        setPersonajeEnBatalla(p => p ? { ...p, statsDerivadas: { ...p.statsDerivadas, hpActual: newPlayerHp } } : null);

        if (newPlayerHp === 0) {
            setWinner('enemy');
            addBattleLog('Has sido derrotado.');
            return;
        }

        setIsPlayerTurn(true);
    };

    const handleStartBattle = (enemy: Enemy) => {
        if (!personaje) return;
        
        let battleReadyCharacter = JSON.parse(JSON.stringify(personaje));
        battleReadyCharacter.statsDerivadas.hpActual = battleReadyCharacter.statsDerivadas.hpMax;
        battleReadyCharacter.statsDerivadas.manaActual = battleReadyCharacter.statsDerivadas.manaMax;
        battleReadyCharacter.statsDerivadas.energiaActual = battleReadyCharacter.statsDerivadas.energiaMax;
        
        setPersonajeEnBatalla(battleReadyCharacter);
        setActiveEnemy({ ...enemy, hp: enemy.maxHp });
        setBattleLog([{ id: crypto.randomUUID(), message: `Comienza la simulación de batalla contra ${enemy.name}.` }]);
        setWinner(null);
        setIsPlayerTurn(true);
        setCurrentView('battle');
    };
    
    const handleBattleEnd = () => {
        if (personajeEnBatalla) {
            updateCharacter(p => {
                const p_copy = JSON.parse(JSON.stringify(personajeEnBatalla));
                return p_copy;
            });
        }
        setCurrentView('arena');
    };

    if (isLoading || !personaje) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
                <p className="mt-4 text-lg">Invocando Maniquí de Simulación...</p>
            </div>
        );
    }
    
    const renderView = () => {
        switch (currentView) {
            case 'arena':
                return <AdvancedBattleArena personaje={personaje} onStartBattle={handleStartBattle} onViewChange={setCurrentView} />;
            case 'class-builder':
                 return <ClassBuilder personaje={personaje} onClassChange={handleClassChange} onAttributeIncrease={handleAttributeIncrease} onResetAttributes={handleResetAttributes} onSaveBuild={handleSaveBuild} onLoadBuild={handleLoadBuild} onViewChange={setCurrentView}/>;
            case 'skill-academy':
                return <SkillAcademy personaje={personaje} onClassChange={handleClassChange} onLearnSkill={handleLearnSkill} onUpgradeSkill={handleUpgradeSkill} onForgetSkill={handleForgetSkill} onDowngradeSkill={handleDowngradeSkill} onEquipSkill={handleEquipSkill} onUnequipSkill={handleUnequipSkill} onViewChange={setCurrentView}/>
            case 'battle':
                return <BattleArena 
                            personaje={personajeEnBatalla!} 
                            enemy={activeEnemy} 
                            battleLog={battleLog} 
                            winner={winner} 
                            isPlayerTurn={isPlayerTurn} 
                            isBossBattle={false} 
                            handlePlayerAttack={handlePlayerAttack} 
                            handlePlayerSkill={handlePlayerSkill}
                            handlePlayerDefend={()=>{}} 
                            handleUseItemInBattle={()=>{}} 
                            handleRestartBattle={()=>{}} 
                            onReturnToHub={handleBattleEnd}
                        />;
            default:
                return (
                    <div className="text-center">
                        <h1 className="text-2xl font-bold">Vista de Simulación: '{currentView}'</h1>
                        <p className="text-muted-foreground">Esta vista aún no ha sido reconstruida.</p>
                    </div>
                );
        }
    }

    return (
        <div className="w-full h-screen flex flex-col">
            <Header personaje={personaje} onNameChange={()=>{}} onApodoChange={()=>{}} onAvatarChange={()=>{}} onBannerChange={()=>{}} isTrainingMode={true} />
            <main className="container mx-auto p-4 md:p-8 flex-grow flex items-center justify-center">
                {renderView()}
            </main>
        </div>
    );
}
