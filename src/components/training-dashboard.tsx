/**
 * @fileOverview El Crisol de Pruebas (v6.0).
 * Re-forjado para presentar la "Sala de Guerra": Héroe vs Adversario en la misma pantalla.
 */
'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import type { Personaje, EquipmentItem, AttributeBuildPreset, Habilidad, HabilidadAprendida, EquipmentBonuses, Enemy, BattleLogEntry, DamageType } from '@/lib/types';
import { useAuth } from '@/components/auth-provider';
import { useNotification } from '@/hooks/useNotification';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Swords, Target, Settings, Shield, Zap, HelpCircle, BarChart3 } from 'lucide-react';
import Link from 'next/link';

import { PlayerStatusCard } from '@/components/player-status-card';
import { AttributeManager, CodexSelector, SavedBuildsViewer } from '@/components/class-builder';
import { SimulationArmory } from '@/components/simulation-armory';
import { SkillAcademy } from '@/components/skill-academy';
import { BattleArena } from '@/components/battle-arena';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';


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
import { ALL_NOVICE_SKILLS, NOVICE_SKILL_CHOICES } from '@/lib/data/skills/novice';
import { ALL_WARRIOR_SKILLS, WARRIOR_SKILL_CHOICES } from '@/lib/data/skills/warrior';
import { ALL_MAGE_SKILLS, MAGE_SKILL_CHOICES } from '@/lib/data/skills/mage';
import { ALL_PRIEST_SKILLS, PRIEST_SKILL_CHOICES } from '@/lib/data/skills/priest';
import { ALL_RANGER_SKILLS, RANGER_SKILL_CHOICES } from '@/lib/data/skills/ranger';
import { ALL_ASSASSIN_SKILLS, ASSASSIN_SKILL_CHOICES } from '@/lib/data/skills/assassin';
import { ScrollArea } from './ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';


const SOULS: Record<string, Partial<Personaje>> = {
    'codex-novice-test': NOVICE_SOUL, 'codex-warrior-test': WARRIOR_SOUL,
    'codex-mage-test': MAGE_SOUL, 'codex-priest-test': PRIEST_SOUL,
    'codex-ranger-test': RANGER_SOUL, 'codex-assassin-test': ASSASSIN_SOUL,
};

const ADVERSARIES: Enemy[] = [INFERNAL_DRAGON_DUMMY, GOBLIN_DUMMY];

const ALL_SKILLS = [ ...ALL_NOVICE_SKILLS, ...ALL_WARRIOR_SKILLS, ...ALL_MAGE_SKILLS, ...ALL_PRIEST_SKILLS, ...ALL_RANGER_SKILLS, ...ALL_ASSASSIN_SKILLS];

const AdversaryMannequinPanel = ({ onSelect, selectedAdversary }: { onSelect: (enemy: Enemy) => void, selectedAdversary: Enemy | null }) => (
     <Card className="bg-black/30 backdrop-blur-sm border-white/10 h-full flex flex-col">
        <CardHeader>
            <CardTitle className="text-2xl text-glow-primary flex items-center gap-2"><Target /> Maniquí del Adversario</CardTitle>
            <CardDescription>Elige un alma para el maniquí enemigo.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow flex flex-col gap-4">
             <div className='flex justify-center'>
                 <img src={selectedAdversary?.avatarUrl || MONSTER_MANNEQUIN.avatarUrl} alt={selectedAdversary?.name || 'Adversario'} className="size-48 rounded-lg border-2 border-destructive" />
            </div>
            <p className="text-center font-bold text-xl">{selectedAdversary?.name || 'Sin Alma'}</p>
            <ScrollArea className="h-48">
                <div className="space-y-2 pr-4">
                    {ADVERSARIES.map(adv => <Button key={adv.id} variant={selectedAdversary?.id === adv.id ? 'default' : 'outline'} className="w-full" onClick={() => onSelect(adv)}>{adv.name}</Button>)}
                </div>
            </ScrollArea>
        </CardContent>
    </Card>
);

const DerivedStatsViewer = ({ stats }: { stats: Personaje['statsDerivadas'] }) => {
    const statItems = [
        { label: 'Ataque Físico', value: `${stats.ataqueFisicoMin}-${stats.ataqueFisicoMax}`, tooltip: 'Daño base de ataques y habilidades físicas.' },
        { label: 'Ataque Mágico', value: `${stats.ataqueMagicoMin}-${stats.ataqueMagicoMax}`, tooltip: 'Daño base de hechizos y habilidades mágicas.' },
        { label: 'Defensa Física', value: stats.defensaFisica, tooltip: 'Reduce el daño físico recibido.' },
        { label: 'Defensa Mágica', value: stats.defensaMagica, tooltip: 'Reduce el daño mágico recibido.' },
        { label: 'Precisión', value: `${stats.precision}%`, tooltip: 'Probabilidad de acertar tus ataques.' },
        { label: 'Evasión', value: `${stats.evasion}%`, tooltip: 'Probabilidad de esquivar ataques enemigos.' },
        { label: 'Prob. Crítico', value: `${stats.probCritico}%`, tooltip: 'Probabilidad de asestar un golpe crítico.' },
        { label: 'Daño Crítico', value: `${stats.dañoCritico}%`, tooltip: 'Multiplicador de daño en un golpe crítico.' },
    ];

    return (
        <Card className='bg-secondary/30'>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><BarChart3 />Estadísticas Derivadas</CardTitle>
                <CardDescription>El poder real de tu Maniquí en combate.</CardDescription>
            </CardHeader>
            <CardContent>
                <TooltipProvider>
                    <ScrollArea className="h-48 pr-2">
                        <div className="space-y-2">
                            {statItems.map(stat => (
                                <div key={stat.label} className="flex justify-between items-center text-sm p-2 rounded-md bg-background/30">
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <span className="font-semibold flex items-center gap-1 cursor-help">
                                                {stat.label} <HelpCircle className="size-3 text-muted-foreground" />
                                            </span>
                                        </TooltipTrigger>
                                        <TooltipContent><p>{stat.tooltip}</p></TooltipContent>
                                    </Tooltip>
                                    <span className="font-mono font-bold">{stat.value}</span>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                </TooltipProvider>
            </CardContent>
        </Card>
    );
};


const HeroMannequinPanel = ({ personaje, onClassChange, onAttributeIncrease, onResetAttributes, onSaveBuild, onLoadBuild, equipmentBonuses, onEquipItem, onUnequipItem, onCheatGiveSet, onLearnSkill, onUpgradeSkill, onEquipSkill, onForgetSkill, onDowngradeSkill, onUnequipSkill }: any) => (
     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
        <div className="flex flex-col gap-6">
            <CodexSelector personaje={personaje} onClassChange={onClassChange} />
            <DerivedStatsViewer stats={personaje.statsDerivadas} />
        </div>
        <div className="flex flex-col gap-6">
            <AttributeManager personaje={personaje} onAttributeIncrease={onAttributeIncrease} onResetAttributes={onResetAttributes} onSaveBuild={onSaveBuild} onLoadBuild={onLoadBuild} />
            <SavedBuildsViewer builds={personaje.buildsGuardadas} />
        </div>
    </div>
);


export function TrainingDashboard() {
    const { user } = useAuth();
    const { notify } = useNotification();
    const [view, setView] = useState<'builder' | 'arena'>('builder');
    const [personaje, setPersonaje] = useState<Personaje | null>(null);
    const [isLoading, setIsLoading] = useState(true);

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
            const { stats } = recalculateStats(personaje);
            setPersonaje(p => p ? ({ ...p, statsDerivadas: stats }) : null);
        }
    }, [personaje?.atributos, personaje?.equipo, personaje?.nivel, personaje?.job.nivelJob, isLoading]);

    const handleClassChange = useCallback((codex: EquipmentItem) => {
        setPersonaje(p => {
            if (!p) return null;
            const soulToPossess = SOULS[codex.id];
            if (!soulToPossess) return p;
            
            const buildsGuardadas = p.buildsGuardadas;
            const mannequin = JSON.parse(JSON.stringify(MANNEQUIN_BLUEPRINT));
            let possessedMannequin = { ...mannequin, ...soulToPossess, inventario: p.inventario, buildsGuardadas };
            
            possessedMannequin.equipo.codex = codex;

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
            const soul = SOULS[p.equipo.codex?.id || 'codex-novice-test'] || NOVICE_SOUL;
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

    const handleLearnSkill = useCallback((skill: Habilidad, choiceLevel: number) => {}, []);
    const handleUpgradeSkill = useCallback((skillId: string, amount: number) => {}, []);
    const handleDowngradeSkill = useCallback((skillId: string) => {}, []);
    const handleEquipSkill = useCallback((skill: HabilidadAprendida, slot: number) => {}, []);
    const handleUnequipSkill = useCallback((slotIndex: number) => {}, []);
    const handleForgetSkill = useCallback((skillId: string, choiceLevel: number) => {}, []);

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
        notify({ title: 'Retirada Táctica', description: 'Has vuelto a la sala de guerra.' });
        setView('builder');
    };

    const handlePlayerAttack = useCallback((skillId?: string) => {
        if (!personaje || !enemy || !isPlayerTurn || winner) return;

        let skill: Habilidad | undefined = undefined;
        let learnedSkill: HabilidadAprendida | undefined = undefined;
        if (skillId) {
            learnedSkill = personaje.habilidadesAprendidas.find(s => s.habilidadId === skillId);
            if(learnedSkill) {
               skill = ALL_SKILLS.find(s => s.id === skillId);
            }
        }
        
        let damage = 0;
        let logMessage = '';

        if(skill && learnedSkill) {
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
            setTimeout(() => {
                const enemyDamage = 20;
                setPersonaje(p => p ? ({ ...p, statsDerivadas: { ...p.statsDerivadas, hpActual: p.statsDerivadas.hpActual - enemyDamage } }) : p);
                setBattleLog(prev => [{ id: crypto.randomUUID(), message: `${enemy.name} ataca e inflige ${enemyDamage} de daño.` }, ...prev]);
                setDamageEvents(prev => [...prev, { id: crypto.randomUUID(), amount: enemyDamage, type: 'damage-crit', isPlayerTarget: true }]);
                setIsPlayerTurn(true);
            }, 1500);
        }
    }, [personaje, enemy, isPlayerTurn, winner, equipmentBonuses]);

    if (isLoading || !personaje) {
        return <div className="flex min-h-screen flex-col items-center justify-center">...Cargando Sala de Guerra...</div>;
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
        <div className="w-full max-w-screen-2xl mx-auto p-4 md:p-6 space-y-6">
            <div className="flex justify-between items-center">
                <div className='flex items-center gap-4'>
                    <Swords className="size-10 text-primary" />
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold text-glow-primary tracking-wider">Sala de Guerra</h1>
                        <p className="text-lg text-muted-foreground">Prepara a tus campeones. La simulación espera tus órdenes.</p>
                    </div>
                </div>
                 <Link href="/" passHref><Button variant="outline"><ArrowLeft className="mr-2"/> Volver a la Realidad</Button></Link>
            </div>

             <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8 h-full">
                     <HeroMannequinPanel {...{ personaje, onClassChange: handleClassChange, handleAttributeIncrease, handleResetAttributes, handleSaveBuild, handleLoadBuild, equipmentBonuses, onEquipItem: handleEquipItem, onUnequipItem: handleUnequipItem, onCheatGiveSet: handleCheatGiveSet, onLearnSkill: handleLearnSkill, onUpgradeSkill: handleUpgradeSkill, onEquipSkill: handleEquipSkill, onForgetSkill: handleForgetSkill, onDowngradeSkill: handleDowngradeSkill, onUnequipSkill: handleUnequipSkill }} />
                </div>

                <div className="lg:col-span-4 flex flex-col gap-6">
                    <AdversaryMannequinPanel onSelect={handleSelectAdversary} selectedAdversary={enemy} />
                     <Card className="bg-black/30 backdrop-blur-sm border-white/10">
                        <CardHeader className="text-center">
                            <CardTitle className="text-2xl text-glow-primary">VS</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Button className="w-full" onClick={handleStartBattle}>
                                <Swords className="mr-2"/>Iniciar Simulación
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
