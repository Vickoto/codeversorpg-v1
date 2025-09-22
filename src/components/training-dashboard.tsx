/**
 * @fileOverview El Crisol de Pruebas (v14.0).
 * Re-forjado con un motor de combate por turnos completamente funcional.
 */
'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import type { Personaje, EquipmentItem, AttributeBuildPreset, Habilidad, HabilidadAprendida, EquipmentBonuses, Enemy, BattleLogEntry, DamageType } from '@/lib/types';
import { useAuth } from '@/components/auth-provider';
import { useNotification } from '@/hooks/useNotification';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Swords, Target, Settings, Shield, Zap, HelpCircle, BarChart3, ChevronDown, BookOpen, Hammer, Wind, Crosshair, BrainCircuit, Heart, Sparkles, SlidersHorizontal, Eye } from 'lucide-react';
import Link from 'next/link';

import { AttributeManager } from '@/components/class-builder';
import { SimulationArmory } from '@/components/simulation-armory';
import { SkillAcademy } from '@/components/skill-academy';
import { BattleArena } from '@/components/battle-arena';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';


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
import { attributeIcons } from '@/lib/icons';

import { MONSTER_MANNEQUIN } from '@/lib/data/monsters/test/monster_mannequin';
import { INFERNAL_DRAGON_DUMMY } from '@/lib/data/monsters/test/infernal_dragon_dummy';
import { GOBLIN_DUMMY } from '@/lib/data/monsters/test/goblin_dummy';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card';
import { ALL_NOVICE_SKILLS } from '@/lib/data/skills/novice';
import { ALL_WARRIOR_SKILLS } from '@/lib/data/skills/warrior';
import { ALL_MAGE_SKILLS } from '@/lib/data/skills/mage';
import { ALL_PRIEST_SKILLS } from '@/lib/data/skills/priest';
import { ALL_RANGER_SKILLS } from '@/lib/data/skills/ranger';
import { ALL_ASSASSIN_SKILLS } from '@/lib/data/skills/assassin';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Input } from './ui/input';
import { SavedBuildsViewer } from './class-builder';


const SOULS: Record<string, Partial<Personaje>> = {
    'codex-novice-test': NOVICE_SOUL, 'codex-warrior-test': WARRIOR_SOUL,
    'codex-mage-test': MAGE_SOUL, 'codex-priest-test': PRIEST_SOUL,
    'codex-ranger-test': RANGER_SOUL, 'codex-assassin-test': ASSASSIN_SOUL,
};

const ADVERSARIES: Enemy[] = [INFERNAL_DRAGON_DUMMY, GOBLIN_DUMMY];

const ALL_SKILLS = [ ...ALL_NOVICE_SKILLS, ...ALL_WARRIOR_SKILLS, ...ALL_MAGE_SKILLS, ...ALL_PRIEST_SKILLS, ...ALL_RANGER_SKILLS, ...ALL_ASSASSIN_SKILLS];
const ALL_SKILLS_MAP = ALL_SKILLS.reduce((acc, skill) => {
    acc[skill.id] = skill;
    return acc;
}, {} as Record<string, Habilidad>);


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

const DerivedStatsViewer = ({ personaje, bonuses }: { personaje: Personaje, bonuses: EquipmentBonuses }) => {
    const { totalAttributes } = useMemo(() => recalculateStats(personaje), [personaje]);

    const statItems = [
        { label: 'Ataque Físico', value: `${personaje.statsDerivadas.ataqueFisicoMin}-${personaje.statsDerivadas.ataqueFisicoMax}`, tooltip: 'Daño base de ataques y habilidades físicas. Escala con Fuerza.', icon: attributeIcons.fuerza },
        { label: 'Ataque Mágico', value: `${personaje.statsDerivadas.ataqueMagicoMin}-${personaje.statsDerivadas.ataqueMagicoMax}`, tooltip: 'Daño base de hechizos. Escala con Inteligencia.', icon: attributeIcons.inteligencia },
        { label: 'Defensa Física', value: personaje.statsDerivadas.defensaFisica, tooltip: 'Reduce el daño físico recibido. Escala con Constitución.', icon: attributeIcons.constitucion },
        { label: 'Defensa Mágica', value: personaje.statsDerivadas.defensaMagica, tooltip: 'Reduce el daño mágico recibido. Escala con Inteligencia.', icon: attributeIcons.inteligencia },
        { label: 'Precisión', value: `${personaje.statsDerivadas.precision}%`, tooltip: 'Probabilidad de acertar tus ataques. Escala con Destreza.', icon: attributeIcons.destreza },
        { label: 'Evasión', value: `${personaje.statsDerivadas.evasion}%`, tooltip: 'Probabilidad de esquivar ataques enemigos. Escala con Agilidad.', icon: attributeIcons.agilidad },
        { label: 'Prob. Crítico', value: `${personaje.statsDerivadas.probCritico}%`, tooltip: 'Probabilidad de asestar un golpe crítico. Escala con Destreza y Suerte.', icon: <><Crosshair className="inline-block size-3" /><Sparkles className="inline-block size-3" /></> },
        { label: 'Daño Crítico', value: `${personaje.statsDerivadas.dañoCritico}%`, tooltip: 'Multiplicador de daño en un golpe crítico. Escala con Destreza.', icon: attributeIcons.destreza },
    ];
    
     const resistances: (keyof Personaje['statsDerivadas'])[] = [
        'resistenciaVeneno', 'resistenciaParalisis', 'resistenciaPetrificacion', 'resistenciaSangrado', 'resistenciaQuemadura',
        'resistenciaSilencio', 'resistenciaCeguera', 'resistenciaConfusion', 'resistenciaSueño', 'resistenciaMaldicion'
    ];


    return (
        <Card className='bg-secondary/30 h-full flex flex-col'>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><BarChart3 />Estadísticas Derivadas</CardTitle>
                <CardDescription>El poder real de tu Maniquí, calculado con equipo y pasivas.</CardDescription>
            </CardHeader>
            <CardContent className='flex-grow min-h-0'>
                <ScrollArea className="h-full max-h-[30rem] pr-2">
                    <TooltipProvider>
                        <div className="space-y-4">
                            <div>
                                <h4 className='font-bold text-lg mb-2 text-primary'>Atributos Totales</h4>
                                {Object.keys(personaje.atributos).map((key) => {
                                    const attrKey = key as keyof Personaje['atributos'];
                                    const baseValue = personaje.atributos[attrKey] || 0;
                                    const bonusValue = bonuses[attrKey] || 0;
                                    const totalValue = totalAttributes[attrKey] || 0;

                                    return (
                                        <div key={key} className="flex justify-between items-center text-sm p-2 rounded-md bg-background/30 mb-1">
                                            <span className="font-semibold capitalize flex items-center gap-2">
                                                {attributeIcons[attrKey]} {key}
                                            </span>
                                            <span className="font-mono font-bold flex items-center gap-1">
                                                {baseValue} <span className="text-green-400 font-normal">(+{bonusValue})</span> = <span className="text-xl text-primary">{totalValue}</span>
                                            </span>
                                        </div>
                                    )
                                })}
                            </div>
                            <div>
                                <h4 className='font-bold text-lg mb-2 text-primary'>Estadísticas de Combate</h4>
                                {statItems.map(stat => (
                                    <div key={stat.label} className="flex justify-between items-center text-sm p-2 rounded-md bg-background/30 mb-1">
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <span className="font-semibold flex items-center gap-2 cursor-help">
                                                    {stat.icon} {stat.label} <HelpCircle className="size-3 text-muted-foreground" />
                                                </span>
                                            </TooltipTrigger>
                                            <TooltipContent><p>{stat.tooltip}</p></TooltipContent>
                                        </Tooltip>
                                        <span className="font-mono font-bold">{stat.value}</span>
                                    </div>
                                ))}
                            </div>
                            <div>
                                <h4 className='font-bold text-lg mb-2 text-primary'>Resistencias</h4>
                                {resistances.map(res => (
                                    <div key={res} className="flex justify-between items-center text-sm p-2 rounded-md bg-background/30 mb-1">
                                        <span className="font-semibold capitalize flex items-center gap-2">
                                            {(res.replace('resistencia', 'Res. '))}
                                        </span>
                                        <span className="font-mono font-bold">{personaje.statsDerivadas[res]}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </TooltipProvider>
                </ScrollArea>
            </CardContent>
        </Card>
    );
};


const HeroMannequinPanel = ({ personaje, onClassChange, handleAttributeIncrease, handleResetAttributes, handleSaveBuild, handleLoadBuild, equipmentBonuses, onEquipItem, onUnequipItem, onCheatGiveSet, onLearnSkill, onUpgradeSkill, onEquipSkill, onForgetSkill, onDowngradeSkill, onUnequipSkill, onUnequipAll, onClearInventory }: any) => {
    const allPlayerCodex = Array.from(new Map([...(personaje.inventario?.equipamiento?.filter((i: EquipmentItem) => i.type === 'codex') || []), ...(personaje.equipo.codex ? [personaje.equipo.codex] : [])].map((item: any) => [item.id, item])).values());
    
    return (
    <div className='space-y-4'>
        <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center bg-black/30 backdrop-blur-sm border-white/10 p-2 rounded-lg gap-2'>
             <h2 className="text-2xl font-bold text-glow-primary flex items-center gap-2"><Settings />Constructor del Héroe</h2>
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="w-full sm:w-auto">
                        <BookOpen className="mr-2"/>
                        {personaje.clase}
                        <ChevronDown className="ml-2"/>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                     {allPlayerCodex.map((codex: EquipmentItem) => (
                         <DropdownMenuItem key={codex.id} onClick={() => onClassChange(codex)}>
                            {codex.nombre.replace('(Prueba)', '').trim()}
                         </DropdownMenuItem>
                     ))}
                </DropdownMenuContent>
             </DropdownMenu>
        </div>
        
        <Accordion type="multiple" defaultValue={['attributes']} className="w-full space-y-4">
             <AccordionItem value="attributes" className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg px-4">
                <AccordionTrigger className="text-xl font-semibold">Atributos y Estadísticas</AccordionTrigger>
                <AccordionContent>
                    <Tabs defaultValue="control" className="w-full pt-4">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="control"><SlidersHorizontal className="mr-2"/>Panel de Control</TabsTrigger>
                            <TabsTrigger value="analysis"><Eye className="mr-2"/>Espejo del Alma</TabsTrigger>
                        </TabsList>
                        <TabsContent value="control" className="mt-4">
                            <div className="flex flex-col gap-6">
                                <AttributeManager personaje={personaje} onAttributeIncrease={handleAttributeIncrease} onResetAttributes={handleResetAttributes} onSaveBuild={handleSaveBuild} onLoadBuild={handleLoadBuild} />
                                <SavedBuildsViewer builds={personaje.buildsGuardadas} />
                            </div>
                        </TabsContent>
                        <TabsContent value="analysis" className="mt-4">
                            <DerivedStatsViewer personaje={personaje} bonuses={equipmentBonuses} />
                        </TabsContent>
                    </Tabs>
                </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="armory" className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg px-4">
                <AccordionTrigger className="text-xl font-semibold">Armería de Simulación</AccordionTrigger>
                <AccordionContent>
                    <div className="pt-4">
                        <SimulationArmory personaje={personaje} onEquipItem={onEquipItem} onUnequipItem={onUnequipItem} onCheatGiveSet={onCheatGiveSet} onUnequipAll={onUnequipAll} onClearInventory={onClearInventory} />
                    </div>
                </AccordionContent>
            </AccordionItem>

            <AccordionItem value="skills" className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg px-4">
                <AccordionTrigger className="text-xl font-semibold">Academia de Habilidades</AccordionTrigger>
                <AccordionContent>
                     <div className="pt-4">
                        <SkillAcademy 
                            personaje={personaje}
                            equipmentBonuses={equipmentBonuses}
                            onClassChange={onClassChange}
                            onLearnSkill={onLearnSkill}
                            onUpgradeSkill={onUpgradeSkill}
                            onDowngradeSkill={onDowngradeSkill}
                            onEquipSkill={onEquipSkill}
                            onForgetSkill={onForgetSkill}
                            onUnequipSkill={onUnequipSkill}
                            onViewChange={() => {}}
                        />
                    </div>
                </AccordionContent>
            </AccordionItem>

        </Accordion>
    </div>
    )
};


type TrainingDashboardProps = {
    view?: 'builder' | 'arena';
    activeZone?: any; // Temporalmente any
}

export function TrainingDashboard({ view: initialView = 'builder', activeZone }: TrainingDashboardProps) {
    const { user } = useAuth();
    const { notify } = useNotification();
    const [view, setView] = useState(initialView);
    const [personaje, setPersonaje] = useState<Personaje | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const [enemy, setEnemy] = useState<Enemy | null>(null);
    const [battleLog, setBattleLog] = useState<BattleLogEntry[]>([]);
    const [damageEvents, setDamageEvents] = useState<any[]>([]);
    const [winner, setWinner] = useState<'player' | 'enemy' | null>(null);
    const [isPlayerTurn, setIsPlayerTurn] = useState(true);
    const [skillCooldowns, setSkillCooldowns] = useState<Record<string, number>>({});

    const { stats: recalculatedStats, bonuses: equipmentBonuses, totalAttributes } = useMemo(() => {
        if (!personaje) return { stats: MANNEQUIN_BLUEPRINT.statsDerivadas, bonuses: {}, totalAttributes: MANNEQUIN_BLUEPRINT.atributos };
        return recalculateStats(personaje);
    }, [personaje]);

    const personajeConStats = useMemo(() => {
        if (!personaje) return null;
        return { ...personaje, statsDerivadas: recalculatedStats, nombre: personaje.clase };
    }, [personaje, recalculatedStats]);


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
                setPersonaje(possessedMannequin);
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
        if (personajeConStats && !isLoading) {
             const currentSessionData = sessionStorage.getItem('trainingMannequin');
             if(JSON.stringify(personajeConStats) !== currentSessionData) {
                sessionStorage.setItem('trainingMannequin', JSON.stringify(personajeConStats));
             }
        }
    }, [personajeConStats, isLoading]);
    
    const updatePersonajeState = useCallback((updater: (p: Personaje) => Personaje) => {
        setPersonaje(prev => {
            if (!prev) return null;
            return updater(prev);
        })
    }, []);

    const handleClassChange = useCallback((codex: EquipmentItem) => {
        updatePersonajeState(p => {
            const soulToPossess = SOULS[codex.id];
            if (!soulToPossess) return p;
            
            const buildsGuardadas = p.buildsGuardadas;
            const mannequin = JSON.parse(JSON.stringify(MANNEQUIN_BLUEPRINT));
            let possessedMannequin = { ...mannequin, ...soulToPossess, inventario: p.inventario, buildsGuardadas };
            
            possessedMannequin.equipo.codex = codex;
            
            notify({ title: "Alma Cambiada", description: `El Maniquí ahora está poseído por: ${soulToPossess.clase}` });
            return possessedMannequin as Personaje;
        });
    }, [notify, updatePersonajeState]);
    
    const handleAttributeIncrease = useCallback((attr: keyof Personaje['atributos'], amount: number) => {
        updatePersonajeState(p => {
            if (p.puntosDisponibles < amount) {
                notify({ variant: 'destructive', title: 'Puntos Insuficientes' });
                return p;
            }
            const newState = { ...p, puntosDisponibles: p.puntosDisponibles - amount, atributos: { ...p.atributos, [attr]: p.atributos[attr] + amount } };
            return newState;
        });
    }, [updatePersonajeState, notify]);

    const handleResetAttributes = useCallback(() => {
        updatePersonajeState(p => {
            const soul = SOULS[p.equipo.codex?.id || 'codex-novice-test'] || NOVICE_SOUL;
            const baseAttributes = soul.atributos!;
            const currentPoints = Object.values(p.atributos).reduce((sum, val) => sum + val, 0) - Object.values(baseAttributes).reduce((sum, val) => sum + val, 0);
            
            const newState = { ...p, atributos: baseAttributes, puntosDisponibles: p.puntosDisponibles + currentPoints };
            notify({ title: 'Atributos Reseteados', description: 'Todos los puntos han sido devueltos.' });
            return newState;
        });
    }, [notify, updatePersonajeState]);
    
    const handleSaveBuild = useCallback(() => {
         updatePersonajeState(p => {
            const currentBuild: AttributeBuildPreset = { nombre: `${p.clase} - Build`, puntos: p.atributos };
            notify({ title: "Build Guardada (Sim)", description: `Tu distribución para ${p.clase} ha sido memorizada.` });
            return { ...p, buildsGuardadas: { ...p.buildsGuardadas, [p.clase]: currentBuild } };
        });
    }, [notify, updatePersonajeState]);

    const handleLoadBuild = useCallback(() => {
       updatePersonajeState(p => {
            if (!p.buildsGuardadas) return p;
            const savedBuild = p.buildsGuardadas[p.clase];
            if (!savedBuild) {
                notify({ variant: 'destructive', title: "Sin Build Guardada", description: `No tienes una build para la clase ${p.clase}.` });
                return p;
            }
            const newState = { ...p, atributos: savedBuild.puntos };
            notify({ title: "Build Cargada (Sim)", description: `Tus atributos han sido reasignados.` });
            return newState;
        });
    }, [notify, updatePersonajeState]);
    
    const handleEquipItem = useCallback((itemToEquip: EquipmentItem) => {
        updatePersonajeState(p => {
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

            notify({ title: 'Equipo Simulado', description: `${itemToEquip.nombre} equipado.` });
            return p_copy;
        });
    }, [notify, updatePersonajeState]);

    const handleUnequipItem = useCallback((slot: keyof Personaje['equipo']) => {
        updatePersonajeState(p => {
            const item = p.equipo[slot];
            if (!item) return p;
            let p_copy = JSON.parse(JSON.stringify(p));
            p_copy.equipo[slot] = null;
            p_copy.inventario.equipamiento.push(item);
            
            notify({ title: 'Equipo Desequipado', description: `${item.nombre} devuelto a la bolsa.` });
            return p_copy;
        });
    }, [notify, updatePersonajeState]);

    const handleUnequipAll = useCallback(() => {
        updatePersonajeState(p => {
            let p_copy = JSON.parse(JSON.stringify(p));
            let itemsUnequipped = 0;
            for (const slot in p_copy.equipo) {
                const key = slot as keyof Personaje['equipo'];
                if (key !== 'codex' && p_copy.equipo[key]) {
                    p_copy.inventario.equipamiento.push(p_copy.equipo[key]);
                    p_copy.equipo[key] = null;
                    itemsUnequipped++;
                }
            }
            if (itemsUnequipped > 0) {
                notify({ title: 'Protocolo de Purga', description: 'Todo el equipo ha sido devuelto a la bolsa.' });
            } else {
                notify({ title: 'Sin Equipo', description: 'No había nada que desequipar.' });
            }
            return p_copy;
        });
    }, [notify, updatePersonajeState]);

    const handleClearInventory = useCallback(() => {
        updatePersonajeState(p => {
            let p_copy = JSON.parse(JSON.stringify(p));
            const itemCount = p_copy.inventario.equipamiento.filter((i: EquipmentItem) => i.type !== 'codex').length;
            p_copy.inventario.equipamiento = p_copy.inventario.equipamiento.filter((i: EquipmentItem) => i.type === 'codex');

            if (itemCount > 0) {
                notify({ title: 'Bolsa Vaciada', description: `Se han eliminado ${itemCount} objetos de la bolsa.` });
            } else {
                notify({ title: 'Bolsa Vacía', description: 'No había objetos de equipo para eliminar.' });
            }
            return p_copy;
        });
    }, [notify, updatePersonajeState]);
    
    const handleCheatGiveSet = useCallback((set: EquipmentItem[]) => {
        updatePersonajeState(p => {
            const p_copy = JSON.parse(JSON.stringify(p));
            p_copy.inventario.equipamiento.push(...set);
            notify({ title: 'Set de Equipo Añadido', description: 'El nuevo set está en tu bolsa.' });
            return p_copy;
        });
    }, [notify, updatePersonajeState]);

    const handleLearnSkill = useCallback((skill: Habilidad, choiceLevel: number) => {
        updatePersonajeState(p => {
            const p_copy = JSON.parse(JSON.stringify(p));
            
            if (skill.tipo === 'Pasiva') {
                p_copy.habilidadesPasivasEquipadas.push({ habilidadId: skill.id, nivelMaestria: 1 });
            }
            
            p_copy.habilidadesAprendidas.push({ habilidadId: skill.id, nivelMaestria: 1 });
            notify({ title: "Habilidad Aprendida", description: `Has aprendido: ${skill.nombre}`});
            return p_copy;
        });
    }, [notify, updatePersonajeState]);
    
    const handleUpgradeSkill = useCallback((skillId: string, amount: number) => {
        updatePersonajeState(p => {
            const p_copy = JSON.parse(JSON.stringify(p));
            const learnedSkill = p_copy.habilidadesAprendidas.find((h: HabilidadAprendida) => h.habilidadId === skillId);
            const skillDef = ALL_SKILLS_MAP[skillId];

            if (!learnedSkill || !skillDef) return p_copy;
            
            const maxLevel = skillDef.maestria.efectosPorNivel.valor?.length || 1;
            let totalCost = 0;
            let levelsUpgraded = 0;

            for (let i = 0; i < amount; i++) {
                const currentLevelIndex = learnedSkill.nivelMaestria + levelsUpgraded - 1;
                if (learnedSkill.nivelMaestria + levelsUpgraded >= maxLevel) break;

                const costForThisLevel = skillDef.maestria.costeMejora[currentLevelIndex];
                if (costForThisLevel === undefined) break;

                if (p_copy.job.puntosJob - totalCost >= costForThisLevel) {
                    totalCost += costForThisLevel;
                    levelsUpgraded++;
                } else {
                    break;
                }
            }

            if (levelsUpgraded > 0) {
                learnedSkill.nivelMaestria += levelsUpgraded;
                p_copy.job.puntosJob -= totalCost;
                notify({ title: "Habilidad Mejorada", description: `${skillDef.nombre} ahora es nivel ${learnedSkill.nivelMaestria}.` });
            } else {
                notify({ variant: 'destructive', title: 'Mejora Fallida', description: 'No tienes suficientes Puntos de Job o la habilidad está al máximo.' });
            }

            return p_copy;
        });
    }, [notify, updatePersonajeState]);

    const handleDowngradeSkill = useCallback((skillId: string) => {
         updatePersonajeState(p => {
            const learnedSkill = p.habilidadesAprendidas.find(h => h.habilidadId === skillId);
            const skillDef = ALL_SKILLS_MAP[skillId];
            if (!learnedSkill || !skillDef || learnedSkill.nivelMaestria <= 1) return p;

            const refundCost = skillDef.maestria.costeMejora[learnedSkill.nivelMaestria - 2];
            
            const p_copy = JSON.parse(JSON.stringify(p));
            const skillInState = p_copy.habilidadesAprendidas.find((h: HabilidadAprendida) => h.habilidadId === skillId);
            skillInState.nivelMaestria--;
            p_copy.job.puntosJob += refundCost;

            notify({ title: "Habilidad Degradada", description: `Has recuperado ${refundCost} PJ de ${skillDef.nombre}.` });
            return p_copy;
        });
    }, [notify, updatePersonajeState]);
    
    const handleForgetSkill = useCallback((skillId: string, choiceLevel: number) => {
        updatePersonajeState(p => {
            const p_copy = JSON.parse(JSON.stringify(p));
            const skillToForget = p_copy.habilidadesAprendidas.find((h: HabilidadAprendida) => h.habilidadId === skillId);
            if (!skillToForget) return p;

            const skillDef = ALL_SKILLS_MAP[skillId];
            let totalRefund = 0;
            if(skillDef) {
                 for(let i=0; i < skillToForget.nivelMaestria - 1; i++) {
                    totalRefund += skillDef.maestria.costeMejora[i] || 0;
                }
            }

            p_copy.habilidadesAprendidas = p_copy.habilidadesAprendidas.filter((h: HabilidadAprendida) => h.habilidadId !== skillId);
            p_copy.habilidadesEquipadas = p_copy.habilidadesEquipadas.map((h: HabilidadAprendida | null) => h?.habilidadId === skillId ? null : h);
            p_copy.habilidadesPasivasEquipadas = p_copy.habilidadesPasivasEquipadas.filter((h: HabilidadAprendida) => h.habilidadId !== skillId);
            p_copy.job.puntosJob += totalRefund;
            
            notify({ title: "Habilidad Olvidada", description: `Has olvidado ${skillDef?.nombre} y recuperado ${totalRefund} PJ.` });
            return p_copy;
        });
    }, [notify, updatePersonajeState]);

    const handleEquipSkill = useCallback((skill: HabilidadAprendida, slot: number) => {
        updatePersonajeState(p => {
            const p_copy = JSON.parse(JSON.stringify(p));
            // Desequipar la habilidad de cualquier otro slot si ya estaba equipada
            p_copy.habilidadesEquipadas = p_copy.habilidadesEquipadas.map((s: HabilidadAprendida | null) => s?.habilidadId === skill.habilidadId ? null : s);
            // Equipar en el nuevo slot
            p_copy.habilidadesEquipadas[slot] = skill;

            notify({ title: "Habilidad Equipada", description: `${ALL_SKILLS_MAP[skill.habilidadId]?.nombre} equipada.` });
            return p_copy;
        });
    }, [notify, updatePersonajeState]);
    
    const handleUnequipSkill = useCallback((slotIndex: number) => {
        updatePersonajeState(p => {
            const p_copy = JSON.parse(JSON.stringify(p));
            const skillToUnequip = p_copy.habilidadesEquipadas[slotIndex];
            if (skillToUnequip) {
                p_copy.habilidadesEquipadas[slotIndex] = null;
                notify({ title: "Habilidad Desequipada", description: `${ALL_SKILLS_MAP[skillToUnequip.habilidadId]?.nombre} desequipada.` });
            }
            return p_copy;
        });
    }, [notify, updatePersonajeState]);

    const handleSelectAdversary = (selectedEnemy: Enemy) => {
        setEnemy({ ...MONSTER_MANNEQUIN, ...selectedEnemy, hp: selectedEnemy.maxHp });
        notify({ title: 'Adversario Seleccionado', description: `Te enfrentarás a: ${selectedEnemy.name}` });
    };
    
    const handleStartBattle = () => {
        if (!personajeConStats) return;
        if (!enemy) {
            notify({ variant: 'destructive', title: 'Sin Adversario', description: 'Selecciona un alma para el maniquí enemigo primero.' });
            return;
        }

        // Restaurar vida y recursos antes de la batalla
        updatePersonajeState(p => {
            const { stats } = recalculateStats(p);
            return {
                ...p,
                statsDerivadas: {
                    ...stats,
                    hpActual: stats.hpMax,
                    manaActual: stats.manaMax,
                    energiaActual: stats.energiaMax,
                }
            };
        });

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
        if (!personajeConStats || !enemy || !isPlayerTurn || winner) return;
    
        const currentPersonaje = { ...personajeConStats };
    
        let skill: Habilidad | undefined;
        let learnedSkill: HabilidadAprendida | undefined;
    
        if (skillId) {
            learnedSkill = currentPersonaje.habilidadesAprendidas.find(s => s.habilidadId === skillId);
            if (learnedSkill) {
                skill = ALL_SKILLS_MAP[skillId];
            }
        }
    
        let damage = 0;
        let logMessage = '';
    
        if (skill && learnedSkill) {
            if (skillCooldowns[skill.id] > 0) {
                notify({ variant: 'destructive', title: 'Habilidad no lista', description: `${skill.nombre} estará disponible en ${skillCooldowns[skill.id]} turnos.` });
                return;
            }
    
            const { min, max } = calculateSkillDamage(currentPersonaje, skill, learnedSkill, totalAttributes);
            damage = Math.floor(Math.random() * (max - min + 1)) + min;
            logMessage = `${currentPersonaje.nombre} usa ${skill.nombre} e inflige ${damage} de daño.`;
            if (skill.tipo === 'Ultimate') {
                setSkillCooldowns(prev => ({ ...prev, [skill.id]: skill.reutilizacionEnTurnos! + 1 }));
            }
        } else {
            // Ataque básico
            const { ataqueFisicoMin, ataqueFisicoMax } = currentPersonaje.statsDerivadas;
            damage = Math.floor(Math.random() * (ataqueFisicoMax - ataqueFisicoMin + 1)) + ataqueFisicoMin;
            logMessage = `${currentPersonaje.nombre} ataca e inflige ${damage} de daño.`;
        }
    
        const newEnemyHp = Math.max(0, enemy.hp - damage);
        setEnemy(e => e ? { ...e, hp: newEnemyHp } : null);
        setBattleLog(prev => [{ id: crypto.randomUUID(), message: logMessage }, ...prev]);
        setDamageEvents(prev => [...prev, { id: crypto.randomUUID(), amount: damage, type: 'damage-max', isPlayerTarget: false }]);
    
        if (newEnemyHp <= 0) {
            setWinner('player');
            setBattleLog(prev => [{ id: crypto.randomUUID(), message: `¡Has derrotado a ${enemy.name}!` }, ...prev]);
        } else {
            setIsPlayerTurn(false);
            // Turno del enemigo
            setTimeout(() => {
                const enemyDamage = Math.floor(Math.random() * 11) + 20; // 20-30 de daño
                
                updatePersonajeState(p => {
                    const newHp = Math.max(0, p.statsDerivadas.hpActual - enemyDamage);
                    if (newHp <= 0) {
                        setWinner('enemy');
                        setBattleLog(prev => [{ id: crypto.randomUUID(), message: `¡Has sido derrotado!` }, ...prev]);
                    }
                    return { ...p, statsDerivadas: { ...p.statsDerivadas, hpActual: newHp } };
                });

                setBattleLog(prev => [{ id: crypto.randomUUID(), message: `${enemy.name} ataca e inflige ${enemyDamage} de daño.` }, ...prev]);
                setDamageEvents(prev => [...prev, { id: crypto.randomUUID(), amount: enemyDamage, type: 'damage-crit', isPlayerTarget: true }]);
    
                setSkillCooldowns(prev => {
                    const newCooldowns: Record<string, number> = {};
                    for (const id in prev) {
                        if (prev[id] > 1) {
                            newCooldowns[id] = prev[id] - 1;
                        }
                    }
                    return newCooldowns;
                });
    
                if (winner !== 'enemy') {
                    setIsPlayerTurn(true);
                }
            }, 1500);
        }
    }, [personajeConStats, enemy, isPlayerTurn, winner, totalAttributes, notify, updatePersonajeState, skillCooldowns]);

    if (isLoading || !personajeConStats) {
        return <div className="flex min-h-screen flex-col items-center justify-center">...Cargando Sala de Guerra...</div>;
    }

    if (view === 'arena' && enemy) {
        return (
            <BattleArena 
                personaje={personajeConStats}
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
                <div className="lg:col-span-8">
                     <HeroMannequinPanel {...{ 
                        personaje: personajeConStats,
                        equipmentBonuses,
                        onClassChange: handleClassChange, 
                        handleAttributeIncrease, 
                        handleResetAttributes, 
                        handleSaveBuild, 
                        handleLoadBuild, 
                        onEquipItem: handleEquipItem, 
                        onUnequipItem: handleUnequipItem, 
                        onCheatGiveSet: handleCheatGiveSet,
                        onLearnSkill: handleLearnSkill,
                        onUpgradeSkill: handleUpgradeSkill,
                        onDowngradeSkill: handleDowngradeSkill,
                        onEquipSkill: handleEquipSkill,
                        onForgetSkill: handleForgetSkill,
                        onUnequipSkill: handleUnequipSkill,
                        onUnequipAll: handleUnequipAll,
                        onClearInventory: handleClearInventory,
                     }} />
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
