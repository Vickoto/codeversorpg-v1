/**
 * @fileOverview El Crisol de Pruebas (v367.0 - El Portal Aislado).
 * Se purgan las importaciones corruptas para estabilizar la Forja.
 */
'use client';

import React, { useState, useMemo, useCallback } from 'react';
import type { Personaje, EquipmentItem, LayoutState, Enemy, BattleLogEntry, InventoryItem, DamageType, Habilidad, HabilidadAprendida, RecalculatedStats, StatBreakdown, Bonus } from '@/lib/types';
import { useCharacterLogic } from '@/hooks/useCharacterLogic';
import { useInventoryLogic } from '@/hooks/useInventoryLogic';
import { useSkillLogic } from '@/hooks/useSkillLogic';
import { useBattleLogic } from '@/hooks/useBattleLogic';
import { useNotification } from '@/hooks/useNotification';

import { Button } from '@/components/ui/button';
import { 
    ArrowLeft, Swords, Target, Settings, BookOpen, Hammer, Search, BarChart3, 
    BrainCircuit, Heart, Sparkles as SparklesIcon, TestTube2, Wind as WindIcon, HelpCircle, GraduationCap, RotateCcw, Star
} from 'lucide-react';
import Link from 'next/link';

import { AttributeManager, SavedBuildsViewer } from '@/components/class-builder';
import { SimulationArmory } from '@/components/simulation-armory';
import { SkillAcademy } from '@/components/skill-academy';
import { BattleArena } from './battle-arena';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { BattleRewardsDialog } from './battle-rewards-dialog';
import { PassiveBonusList } from './passive-bonus-list';
import { TooltipProvider } from '@/components/ui/tooltip';

import { recalculateStats } from '@/lib/stats';
import { attributeIcons } from '@/lib/icons';
import { CLASS_RELEVANT_STATS, statDescriptions } from '@/lib/data/classes/index.tsx';

import { MONSTER_MANNEQUIN, INFERNAL_DRAGON_DUMMY, GOBLIN_DUMMY, INVISIBLE_DUMMY_MONSTER } from '@/lib/data/monsters/test';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card';
import { ALL_SKILLS_MAP } from '@/lib/data/test/skills';

import { ScrollArea } from './ui/scroll-area';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { calculateSkillDamage } from '@/lib/combat';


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
                    {[GOBLIN_DUMMY, INFERNAL_DRAGON_DUMMY].map(adv => <Button key={adv.id} variant={selectedAdversary?.id === adv.id ? 'default' : 'outline'} className="w-full" onClick={() => onSelect(adv)}>{adv.name}</Button>)}
                </div>
            </ScrollArea>
        </CardContent>
    </Card>
);

const DerivedStatsViewer = ({ breakdown }: { breakdown: RecalculatedStats['breakdown'] }) => {
    
    const renderStatRow = (statKey: keyof Personaje['atributos'] | keyof Personaje['statsDerivadas'], label: string) => {
        const b = breakdown[statKey as keyof typeof breakdown];
        if (!b || b.total === 0 && b.base === 0 && b.equipo === 0 && b.pasivas.flats === 0 && b.pasivas.percents === 0) return null;

        let displayValue = b.total.toFixed(0);
        
        return (
            <div key={statKey} className="flex justify-between items-center text-sm p-1">
                <span className="font-semibold capitalize flex items-center gap-2">{attributeIcons[statKey as keyof typeof attributeIcons] || <Star className="size-4" />} {label}</span>
                <div className="font-mono text-right text-blue-300">
                    {b.base}
                    {b.bonoNivel > 0 && <span className="text-yellow-400"> +{b.bonoNivel}</span>}
                    {b.equipo > 0 && <span className="text-green-400"> +{b.equipo}</span>}
                    {b.pasivas.flats > 0 && <span className="text-cyan-400"> +{b.pasivas.flats}</span>}
                    {b.pasivas.percents > 0 && <span className="text-violet-400"> +{b.pasivas.percents.toFixed(0)}%</span>}
                    <span className="text-white"> = </span>
                    <span className="font-bold text-base text-foreground">{displayValue}</span>
                </div>
            </div>
        );
    }
    
    return (
        <Card className='bg-secondary/30 h-full flex flex-col'>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><BarChart3 />Espejo del Alma</CardTitle>
                <CardDescription>El poder real de tu Maniquí, desglosado por origen.</CardDescription>
            </CardHeader>
            <CardContent className='flex-grow min-h-0'>
                <ScrollArea className="h-full pr-2">
                    <div className="space-y-4">
                        <div>
                            <h4 className='font-bold text-lg mb-2 text-primary'>Atributos Primarios</h4>
                            {Object.keys(breakdown).filter(key => key in attributeIcons).map(key => renderStatRow(key as keyof Personaje['atributos'], key))}
                        </div>
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    );
};


const ActiveSkillsTestBench = ({ personaje, totalAttributes }: { personaje: Personaje, totalAttributes: any }) => {
    const activeSkills = personaje.habilidadesAprendidas.filter(h => {
        const def = ALL_SKILLS_MAP[h.habilidadId];
        return def && def.tipo !== 'Pasiva';
    });

    return (
        <Card className='bg-secondary/30 h-full flex flex-col'>
            <CardHeader>
                <CardTitle>Arsenal Táctico</CardTitle>
                <CardDescription>El poder real de tus habilidades activas con tu build actual.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
                <ScrollArea className="h-72">
                    <div className="space-y-2 pr-4">
                        {activeSkills.length > 0 ? (
                            activeSkills.map(learnedSkill => {
                                const skillDef = ALL_SKILLS_MAP[learnedSkill.habilidadId];
                                if (!skillDef) return null;
                                const power = calculateSkillDamage(personaje, skillDef, learnedSkill, totalAttributes);
                                
                                return (
                                    <div key={learnedSkill.habilidadId} className="flex justify-between items-center p-2 rounded-md bg-background/50">
                                        <div>
                                            <p className="font-semibold">{skillDef.nombre} <span className="text-xs text-muted-foreground">(Nv. {learnedSkill.nivelMaestria})</span></p>
                                            <p className="text-xs text-muted-foreground">{skillDef.tipo}</p>
                                        </div>
                                        <p className="text-xl font-bold text-primary">{power}</p>
                                    </div>
                                );
                            })
                        ) : (
                             <p className="text-center text-muted-foreground pt-12">No has aprendido habilidades activas.</p>
                        )}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    );
};

const PassiveSkillsTestBench = ({ personaje }: { personaje: Personaje }) => {
    return (
        <Card className='bg-secondary/30 h-full flex flex-col'>
            <CardHeader>
                <CardTitle>Banco de Pruebas: Talentos Pasivos</CardTitle>
                <CardDescription>Los talentos que moldean tu poder de forma permanente.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
                <ScrollArea className="h-48">
                    <div className="space-y-2 pr-4">
                        {personaje.habilidadesPasivasEquipadas.length > 0 ? (
                            personaje.habilidadesPasivasEquipadas.map(pasiva => {
                                const skillDef = ALL_SKILLS_MAP[pasiva.habilidadId];
                                if (!skillDef || !skillDef.stats) return null;

                                const bonuses = (['flats', 'percents'] as const).flatMap(type => {
                                    const entries = skillDef.stats?.[type];
                                    if (!entries) return [];

                                    return Object.entries(entries).map(([stat, progression]) => {
                                        const masterIndex = pasiva.nivelMaestria - 1;
                                        if (Array.isArray(progression) && masterIndex < progression.length) {
                                            return {
                                                stat,
                                                value: `+${progression[masterIndex]}${type === 'percents' ? '%' : ''}`,
                                                icon: attributeIcons[stat as keyof typeof attributeIcons]
                                            };
                                        }
                                        return null;
                                    }).filter((b): b is Bonus => b !== null);
                                });
                                
                                return (
                                    <Card key={pasiva.habilidadId} className="bg-black/20 border-yellow-400/30 p-4">
                                        <CardTitle className="flex items-center gap-2 text-lg text-yellow-300">{skillDef.nombre}</CardTitle>
                                        <CardDescription className="mt-2">{skillDef.descripcion}</CardDescription>
                                        <div className="mt-3">
                                            <PassiveBonusList bonuses={bonuses} />
                                        </div>
                                    </Card>
                                )
                            })
                        ) : (
                             <p className="text-center text-muted-foreground pt-12">No tienes talentos pasivos equipados.</p>
                        )}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    );
};


type TrainingDashboardProps = {
    view?: 'builder' | 'arena';
    activeZone?: any;
}

export function TrainingDashboard({ view: initialView = 'builder', activeZone }: TrainingDashboardProps) {
    const {
        personaje,
        isLoading,
        breakdown,
        totalAttributes,
        totalBonuses,
        charLevelInput,
        setCharLevelInput,
        jobLevelInput,
        setJobLevelInput,
        handleLevelChange,
        handleClassChange,
        handleAttributeIncrease,
        handleResetAttributes,
        handleSaveBuild,
        handleLoadBuild,
        updatePersonajeState,
    } = useCharacterLogic();

    const {
        handleEquipItem,
        handleUnequipItem,
        handleUnequipAll,
        handleClearInventory,
        handleCheatGiveSet,
    } = useInventoryLogic(updatePersonajeState);

    const {
        handleLearnSkill,
        handleUpgradeSkill,
        handleDowngradeSkill,
        handleForgetSkill,
        handleRefundAllPj,
    } = useSkillLogic(updatePersonajeState);
    
    const {
        enemy,
        setEnemy,
        battleResult,
        isBattleArenaOpen,
        setIsBattleArenaOpen,
        battleLayouts,
        setBattleLayouts,
        handleBattleEnd,
        handleStartBattle,
        handleFleeBattle,
        handleSkillExecute,
        handleItemExecute,
        handleEnemyTurn,
    } = useBattleLogic(personaje, totalAttributes, updatePersonajeState);

    const handleSelectAdversary = (selectedEnemy: Enemy) => {
        setEnemy({ ...MONSTER_MANNEQUIN, ...selectedEnemy, hp: selectedEnemy.maxHp });
    };
    
    const handleTestRewards = () => {
        handleBattleEnd('win', INVISIBLE_DUMMY_MONSTER.battleRewards);
    };

    if (isLoading || !personaje || !breakdown) {
        return <div className="flex min-h-screen flex-col items-center justify-center">...Cargando Sala de Guerra...</div>;
    }
    
    return (
      <TooltipProvider>
          <div className="w-full max-w-screen-2xl mx-auto p-4 md:p-6 space-y-6">
              <div className="flex justify-between items-center">
                  <div className='flex items-center gap-4'>
                      <Swords className="size-10 text-primary" />
                      <div>
                          <h1 className="text-3xl md:text-4xl font-bold text-glow-primary tracking-wider">Sala de Guerra</h1>
                          <p className="text-lg text-muted-foreground">Prepara a tus campeones. La simulación espera tus órdenes.</p>
                      </div>
                  </div>
                  <div className="flex items-center gap-2">
                      <Link href="/" passHref><Button variant="outline"><ArrowLeft className="mr-2"/> Volver a la Realidad</Button></Link>
                  </div>
              </div>

               <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-8">
                       <div className='space-y-4'>
                          <div className='flex flex-wrap justify-between items-center bg-black/30 backdrop-blur-sm border-white/10 p-2 rounded-lg gap-4'>
                               <div className='flex items-center gap-4'>
                                  <h2 className="text-2xl font-bold text-glow-primary flex items-center gap-2"><Settings />Constructor del Héroe</h2>
                                  <div className='text-sm text-muted-foreground'>
                                      <span>Nivel: {personaje.nivel}</span>
                                      <span className="text-primary font-bold"> / Job: {personaje.job.nivelJob}</span>
                                  </div>
                               </div>
                               <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                      <Button variant="outline" className="w-full sm:w-auto">
                                          <BookOpen className="mr-2"/>
                                          {personaje.clase}
                                      </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent>
                                       {Array.from(new Map([...(personaje.inventario?.equipamiento?.filter((i: EquipmentItem) => i.type === 'codex') || []), ...(personaje.equipo.codex ? [personaje.equipo.codex] : [])].map((item: any) => [item.id, item])).values()).map((codex: EquipmentItem) => (
                                           <DropdownMenuItem key={codex.id} onClick={() => handleClassChange(codex)}>
                                              {codex.nombre.replace('(Prueba)', '').trim()}
                                           </DropdownMenuItem>
                                       ))}
                                  </DropdownMenuContent>
                               </DropdownMenu>
                          </div>
                          <Accordion type="multiple" defaultValue={['skill-academy']} className="w-full space-y-4">
                              <AccordionItem value="skill-academy" className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg px-4">
                                  <AccordionTrigger className="text-xl font-semibold flex items-center gap-4">
                                      <span>Academia de Habilidades</span>
                                  </AccordionTrigger>
                                  <AccordionContent className="pt-4">
                                       <SkillAcademy 
                                          personaje={personaje}
                                          onLearnSkill={handleLearnSkill}
                                          onUpgradeSkill={handleUpgradeSkill}
                                          onDowngradeSkill={handleDowngradeSkill}
                                          onForgetSkill={handleForgetSkill}
                                          totalAttributes={totalAttributes}
                                      />
                                  </AccordionContent>
                              </AccordionItem>
                          </Accordion>
                      </div>
                  </div>

                  <div className="lg:col-span-4 flex flex-col gap-6">
                      <AdversaryMannequinPanel onSelect={handleSelectAdversary} selectedAdversary={enemy} />
                       <Card className="bg-black/30 backdrop-blur-sm border-white/10">
                          <CardHeader className="text-center">
                              <CardTitle className="text-2xl text-glow-primary">VS</CardTitle>
                          </CardHeader>
                          <CardContent>
                              <Button className="w-full" onClick={() => handleStartBattle()}>
                                  <Swords className="mr-2"/>Iniciar Simulación
                              </Button>
                          </CardContent>
                      </Card>
                  </div>
              </div>
          </div>
      </TooltipProvider>
    );
}
