/**
 * @fileOverview El Crisol de Pruebas (v5.0).
 * Re-forjado para incluir la Arena de Combate y un ciclo de simulación completo.
 */
'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import type { Personaje, EquipmentItem, AttributeBuildPreset, Habilidad, HabilidadAprendida, EquipmentBonuses, Enemy, BattleLogEntry, DamageType } from '@/lib/types';
import { useAuth } from '@/components/auth-provider';
import { useNotification } from '@/hooks/useNotification';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Swords, Target } from 'lucide-react';
import Link from 'next/link';

import { PlayerStatusCard } from '@/components/player-status-card';
import { AttributeManager, CodexSelector, SavedBuildsViewer } from '@/components/class-builder';
import { SimulationArmory } from '@/components/simulation-armory';
import { SkillAcademy } from '@/components/skill-academy';
import { BattleArena } from '@/components/battle-arena';

import { MANNEQUIN_BLUEPRINT } from '@/lib/data/test/personajes/mannequin';
import { NOVICE_SOUL } from '@/lib/data/test/personajes/novice_soul';
import { WARRIOR_SOUL } from '@/lib/data/test/personajes/warrior_soul';
import { MAGE_SOUL } from '@/lib/data/test/personajes/mage_soul';
import { PRIEST_SOUL } from '@/lib/data/test/personajes/priest_soul';
import { RANGER_SOUL } from '@/lib/data/test/personajes/ranger_soul';
import { ASSASSIN_SOUL } from '@/lib/data/test/personajes/assassin_soul';

import { INVENTARIO_PRUEBA_INICIAL } from '@/lib/data/test/inventario_test';
import { recalculateStats } from '@/lib/stats';
import { calculateSkillDamage } from '@/lib/combat';

import { MONSTER_MANNEQUIN } from '@/lib/data/monsters/test/monster_mannequin';
import { INFERNAL_DRAGON_DUMMY } from '@/lib/data/monsters/test/infernal_dragon_dummy';
import { GOBLIN_DUMMY } from '@/lib/data/monsters/test/goblin_dummy';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card';

const SOULS: Record<string, Partial<Personaje>> = {
    'codex-novice-test': NOVICE_SOUL, 'codex-warrior-test': WARRIOR_SOUL,
    'codex-mage-test': MAGE_SOUL, 'codex-priest-test': PRIEST_SOUL,
    'codex-ranger-test': RANGER_SOUL, 'codex-assassin-test': ASSASSIN_SOUL,
};

const ADVERSARIES: Enemy[] = [INFERNAL_DRAGON_DUMMY, GOBLIN_DUMMY];

const ALL_SKILLS = [ ...NOVICE_SOUL.habilidadesAprendidas || [], ...WARRIOR_SOUL.habilidadesAprendidas || [], ...MAGE_SOUL.habilidadesAprendidas || [], ...PRIEST_SOUL.habilidadesAprendidas || [], ...RANGER_SOUL.habilidadesAprendidas || [], ...ASSASSIN_SOUL.habilidadesAprendidas || []]


const AdversarySelector = ({ onSelect, onStartBattle }: { onSelect: (enemy: Enemy) => void, onStartBattle: () => void }) => (
    <Card className="bg-secondary/30">
        <CardHeader>
            <CardTitle className="flex items-center gap-2"><Target /> Adversario</CardTitle>
            <CardDescription>Elige un alma para el Maniquí enemigo y comienza el combate.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
            {ADVERSARIES.map(adv => <Button key={adv.id} variant="outline" className="w-full" onClick={() => onSelect(adv)}>{adv.name}</Button>)}
            <Button className="w-full" onClick={onStartBattle}><Swords className="mr-2"/>Entrar a la Arena</Button>
        </CardContent>
    </Card>
);


export function TrainingDashboard() {
    const { user } = useAuth();
    const { notify } = useNotification();
    const [view, setView] = useState<'builder' | 'arena'>('builder');
    const [personaje, setPersonaje] = useState<Personaje | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Battle State
    const [enemy, setEnemy] = useState<Enemy | null>(null);
    const [battleLog, setBattleLog] = useState<BattleLogEntry[]>([]);
    const [damageEvents, setDamageEvents] = useState<any[]>([]);
    const [winner, setWinner] = useState<'player' | 'enemy' | null>(null);
    const [isPlayerTurn, setIsPlayerTurn] = useState(true);

    const equipmentBonuses = useMemo(() => {
        if (!personaje) return {} as EquipmentBonuses;
        return recalculateStats(personaje).bonuses;
    }, [personaje]);

    const initializeMannequin = useCallback(() => {
        if (typeof window === 'undefined' || !user) return;
        try {
            const savedState = sessionStorage.getItem('trainingMannequin');
            if (savedState) {
                setPersonaje(JSON.parse(savedState));
            } else {
                const mannequin = JSON.parse(JSON.stringify(MANNEQUIN_BLUEPRINT));
                const soul = NOVICE_SOUL;
                const possessedMannequin = { ...mannequin, ...soul, inventario: INVENTARIO_PRUEBA_INICIAL };
                const { stats } = recalculateStats(possessedMannequin as Personaje);
                setPersonaje({ ...possessedMannequin, statsDerivadas: stats });
            }
        } catch (error) {
            console.error("Error al inicializar el maniquí:", error);
            sessionStorage.removeItem('trainingMannequin');
        } finally {
            setIsLoading(false);
        }
    }, [user]);

    useEffect(() => {
        initializeMannequin();
    }, [initializeMannequin]);

    useEffect(() => {
        if (personaje && !isLoading) {
            sessionStorage.setItem('trainingMannequin', JSON.stringify(personaje));
        }
    }, [personaje, isLoading]);

    const handleClassChange = useCallback((codex: EquipmentItem) => {
        setPersonaje(p => {
            if (!p) return null;
            const soulToPossess = SOULS[codex.id];
            if (!soulToPossess) return p;
            
            const buildsGuardadas = p.buildsGuardadas;
            const mannequin = JSON.parse(JSON.stringify(MANNEQUIN_BLUEPRINT));
            let possessedMannequin = { ...mannequin, ...soulToPossess, inventario: p.inventario, buildsGuardadas };
            const { stats } = recalculateStats(possessedMannequin as Personaje);
            possessedMannequin = { ...possessedMannequin, statsDerivadas: stats };

            notify({ title: "Alma Cambiada", description: `El Maniquí ahora está poseído por: ${soulToPossess.clase}` });
            return possessedMannequin as Personaje;
        });
    }, [notify]);
    
    const handleAttributeIncrease = useCallback((attr: keyof Personaje['atributos']) => {
        setPersonaje(p => {
            if (!p || p.puntosDisponibles <= 0) return p;
            const newState = { ...p, puntosDisponibles: p.puntosDisponibles - 1, atributos: { ...p.atributos, [attr]: p.atributos[attr] + 1 } };
            return { ...newState, statsDerivadas: recalculateStats(newState).stats };
        });
    }, []);

    const handleResetAttributes = useCallback(() => {
        setPersonaje(p => {
            if (!p) return null;
            const soul = SOULS[p.equipo.codex?.id || ''] || NOVICE_SOUL;
            const baseAttributes = soul.atributos!;
            const totalPoints = p.nivel - 1;
            const newState = { ...p, atributos: baseAttributes, puntosDisponibles: totalPoints };
            notify({ title: 'Atributos Reseteados', description: 'Todos los puntos han sido devueltos.' });
            return { ...newState, statsDerivadas: recalculateStats(newState as Personaje).stats };
        });
    }, [notify]);
    
    const handleSaveBuild = useCallback(() => {
         setPersonaje(p => {
            if (!p) return null;
            const currentBuild: AttributeBuildPreset = { nombre: `${p.clase} - Build`, puntos: p.atributos };
            notify({ title: "Build Guardada (Sim)", description: `Tu distribución para ${p.clase} ha sido memorizada.` });
            return { ...p, buildsGuardadas: { ...p.buildsGuardadas, [p.clase]: currentBuild } };
        });
    }, [notify]);

    const handleLoadBuild = useCallback(() => {
       setPersonaje(p => {
            if (!p || !p.buildsGuardadas) return p;
            const savedBuild = p.buildsGuardadas[p.clase];
            if (!savedBuild) {
                notify({ variant: 'destructive', title: "Sin Build Guardada", description: `No tienes una build para la clase ${p.clase}.` });
                return p;
            }
            const newState = { ...p, atributos: savedBuild.puntos };
            notify({ title: "Build Cargada (Sim)", description: `Tus atributos han sido reasignados.` });
            return { ...newState, statsDerivadas: recalculateStats(newState).stats };
        });
    }, [notify]);
    
    const handleEquipItem = useCallback((itemToEquip: EquipmentItem) => {
        setPersonaje(p => {
            if (!p) return null;
            let p_copy = JSON.parse(JSON.stringify(p));
            const slot = itemToEquip.type as keyof Personaje['equipo'];
            const currentItem = p_copy.equipo[slot];
            
            p_copy.inventario.equipamiento = p_copy.inventario.equipamiento.filter((i: EquipmentItem) => i.id !== itemToEquip.id);
            if (currentItem) p_copy.inventario.equipamiento.push(currentItem);
            p_copy.equipo[slot] = itemToEquip;
            
            if (itemToEquip.type === 'armaDosManos') {
              if (p_copy.equipo.arma) { p_copy.inventario.equipamiento.push(p_copy.equipo.arma); p_copy.equipo.arma = null; }
              if (p_copy.equipo.escudo) { p_copy.inventario.equipamiento.push(p_copy.equipo.escudo); p_copy.equipo.escudo = null; }
            } else if (itemToEquip.type === 'arma' || itemToEquip.type === 'escudo') {
              if (p_copy.equipo.armaDosManos) { p_copy.inventario.equipamiento.push(p_copy.equipo.armaDosManos); p_copy.equipo.armaDosManos = null; }
            }

            p_copy.statsDerivadas = recalculateStats(p_copy).stats;
            notify({ title: 'Equipo Simulado', description: `${itemToEquip.nombre} equipado.` });
            return p_copy;
        });
    }, [notify]);

    const handleUnequipItem = useCallback((slot: keyof Personaje['equipo']) => {
        setPersonaje(p => {
            if (!p) return null;
            const item = p.equipo[slot];
            if (!item) return p;
            let p_copy = JSON.parse(JSON.stringify(p));
            p_copy.equipo[slot] = null;
            p_copy.inventario.equipamiento.push(item);
            p_copy.statsDerivadas = recalculateStats(p_copy).stats;
            notify({ title: 'Equipo Desequipado', description: `${item.nombre} devuelto a la bolsa.` });
            return p_copy;
        });
    }, [notify]);
    
    const handleCheatGiveSet = useCallback((set: EquipmentItem[]) => {
        setPersonaje(p => {
            if(!p) return null;
            const p_copy = JSON.parse(JSON.stringify(p));
            p_copy.inventario.equipamiento.push(...set);
            notify({ title: 'Set de Equipo Añadido', description: 'El nuevo set está en tu bolsa.' });
            return p_copy;
        });
    }, [notify]);

    // Battle Logic
    const handleSelectAdversary = (selectedEnemy: Enemy) => {
        setEnemy({ ...MONSTER_MANNEQUIN, ...selectedEnemy, hp: selectedEnemy.maxHp });
        notify({ title: 'Adversario Seleccionado', description: `Te enfrentarás a: ${selectedEnemy.name}` });
    };
    
    const handleStartBattle = () => {
        if (!enemy) {
            notify({ variant: 'destructive', title: 'Sin Adversario', description: 'Selecciona un alma para el maniquí enemigo primero.' });
            return;
        }
        setBattleLog([{ id: crypto.randomUUID(), message: `¡${enemy.name} aparece!` }]);
        setWinner(null);
        setIsPlayerTurn(true);
        setDamageEvents([]);
        setView('arena');
    };

    const handleFlee = () => {
        notify({ title: 'Retirada Táctica', description: 'Has vuelto a la zona de preparación.' });
        setView('builder');
        setEnemy(null);
    };

    const handlePlayerAttack = useCallback((skillId?: string) => {
        if (!personaje || !enemy || !isPlayerTurn || winner) return;

        let skill: Habilidad | undefined = undefined;
        let learnedSkill: HabilidadAprendida | undefined = undefined;
        if (skillId) {
            learnedSkill = personaje.habilidadesAprendidas.find(s => s.habilidadId === skillId);
            if(learnedSkill) {
               const allSkills = [ ...ALL_NOVICE_SKILLS, ...ALL_WARRIOR_SKILLS, ...ALL_MAGE_SKILLS, ...ALL_PRIEST_SKILLS, ...ALL_RANGER_SKILLS, ...ALL_ASSASSIN_SKILLS ];
               skill = allSkills.find(s => s.id === skillId);
            }
        }
        
        let damage = 0;
        let logMessage = '';

        if(skill) {
            const {min, max} = calculateSkillDamage(personaje, skill, learnedSkill, equipmentBonuses);
            damage = Math.floor(Math.random() * (max - min + 1)) + min;
            logMessage = `${personaje.nombre} usa ${skill.nombre} e inflige ${damage} de daño.`;
        } else {
            damage = Math.floor(Math.random() * (personaje.statsDerivadas.ataqueFisicoMax - personaje.statsDerivadas.ataqueFisicoMin + 1)) + personaje.statsDerivadas.ataqueFisicoMin;
            logMessage = `${personaje.nombre} ataca e inflige ${damage} de daño.`;
        }

        const newEnemyHp = enemy.hp - damage;
        setEnemy(e => e ? ({ ...e, hp: newEnemyHp }) : null);
        setBattleLog(prev => [{ id: crypto.randomUUID(), message: logMessage }, ...prev]);
        setDamageEvents(prev => [...prev, { id: crypto.randomUUID(), amount: damage, type: 'damage-max', isPlayerTarget: false }]);
        
        if (newEnemyHp <= 0) {
            setWinner('player');
            setBattleLog(prev => [{ id: crypto.randomUUID(), message: `¡Has derrotado a ${enemy.name}!` }, ...prev]);
        } else {
            setIsPlayerTurn(false);
            // Lógica del turno enemigo (placeholder)
            setTimeout(() => {
                const enemyDamage = 20; // Placeholder
                setPersonaje(p => p ? ({ ...p, statsDerivadas: { ...p.statsDerivadas, hpActual: p.statsDerivadas.hpActual - enemyDamage } }) : p);
                setBattleLog(prev => [{ id: crypto.randomUUID(), message: `${enemy.name} ataca e inflige ${enemyDamage} de daño.` }, ...prev]);
                setDamageEvents(prev => [...prev, { id: crypto.randomUUID(), amount: enemyDamage, type: 'damage-crit', isPlayerTarget: true }]);
                setIsPlayerTurn(true);
            }, 1500);
        }
    }, [personaje, enemy, isPlayerTurn, winner, equipmentBonuses]);

    if (isLoading || !personaje) {
        return <div className="flex min-h-screen flex-col items-center justify-center">...Cargando Crisol...</div>;
    }

    if (view === 'arena' && enemy) {
        return (
            <BattleArena 
                personaje={personaje}
                enemy={enemy}
                battleLog={battleLog}
                damageEvents={damageEvents}
                isPlayerTurn={isPlayerTurn}
                winner={winner}
                onPlayerAttack={handlePlayerAttack}
                onUseItem={() => {}}
                onFlee={handleFlee}
                onRestartBattle={handleFlee}
            />
        )
    }
    
    return (
        <div className="w-full max-w-screen-2xl mx-auto p-4 md:p-6">
            <div className="flex justify-between items-center mb-6">
                <div className='flex items-center gap-4'>
                    <Swords className="size-10 text-primary" />
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold text-glow-primary tracking-wider">Crisol de Pruebas</h1>
                        <p className="text-lg text-muted-foreground">Forja tu leyenda. Unifica el Banco de Clases, la Armería y la Academia de Habilidades.</p>
                    </div>
                </div>
                 <Link href="/" passHref><Button variant="outline"><ArrowLeft className="mr-2"/> Volver a la Realidad</Button></Link>
            </div>
            
             <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-3 flex flex-col gap-6">
                    <PlayerStatusCard personaje={personaje} />
                    <CodexSelector personaje={personaje} onClassChange={handleClassChange} />
                    <AttributeManager personaje={personaje} onAttributeIncrease={handleAttributeIncrease} onResetAttributes={handleResetAttributes} onSaveBuild={handleSaveBuild} onLoadBuild={handleLoadBuild} />
                    <SavedBuildsViewer builds={personaje.buildsGuardadas} />
                </div>
                <div className="lg:col-span-5">
                    <SkillAcademy
                        personaje={personaje} equipmentBonuses={equipmentBonuses} onLearnSkill={()=>{}}
                        onUpgradeSkill={()=>{}} onEquipSkill={()=>{}} onForgetSkill={()=>{}} onDowngradeSkill={()=>{}}
                        onUnequipSkill={()=>{}} onClassChange={handleClassChange} onViewChange={()=>{}}
                    />
                </div>
                <div className="lg:col-span-4 flex flex-col gap-6">
                     <SimulationArmory 
                        personaje={personaje} onEquipItem={handleEquipItem} onUnequipItem={handleUnequipItem}
                        onCheatGiveSet={handleCheatGiveSet}
                    />
                    <AdversarySelector onSelect={handleSelectAdversary} onStartBattle={handleStartBattle} />
                </div>
            </div>
        </div>
    );
}
