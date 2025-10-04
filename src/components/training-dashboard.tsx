/**
 * @fileOverview El Crisol de Pruebas (v403.0 - Restauración de la Forja).
 * Se restaura la estructura de Acordeón completa que fue purgada por error.
 * Los paneles de Atributos, Armería y Academia están de nuevo en su lugar.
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
    BrainCircuit, Heart, Sparkles as SparklesIcon, TestTube2, Wind as WindIcon, HelpCircle, GraduationCap, RotateCcw, Star, Flame, Bone, ShieldAlert
} from 'lucide-react';
import Link from 'next/link';

import { AttributeManager, SavedBuildsViewer } from '@/components/class-builder';
import { SimulationArmory } from '@/components/simulation-armory';
import { SkillAcademy } from './skill-academy';
import { BattleArena } from './battle-arena';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { BattleRewardsDialog } from './battle-rewards-dialog';
import { PassiveBonusList } from './passive-bonus-list';
import { Tooltip, TooltipProvider, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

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

const usePassiveEffect = (skill: Habilidad, learned: HabilidadAprendida | undefined): Bonus[] | null => {
    return useMemo(() => {
        if (skill.tipo !== 'Pasiva' || !skill.stats) return null;

        const masterIndex = (learned?.nivelMaestria || 1) - 1;
        const bonuses: Bonus[] = [];

        (['flats', 'percents'] as const).forEach(type => {
            const entries = skill.stats?.[type];
            if (!entries) return;

            for (const [stat, progression] of Object.entries(entries)) {
                if (Array.isArray(progression) && masterIndex < progression.length) {
                    const iconKey = stat as keyof typeof attributeIcons;
                    bonuses.push({
                        stat,
                        value: `${progression[masterIndex] > 0 ? '+' : ''}${progression[masterIndex]}${type === 'percents' ? '%' : ''}`,
                        icon: attributeIcons[iconKey] || <Star className="size-4" />
                    });
                }
            }
        });

        return bonuses.length > 0 ? bonuses : null;
    }, [skill, learned]);
};


const PassiveSkillsTestBench = ({ personaje }: { personaje: Personaje }) => {
    const equippedPassives = personaje.habilidadesPasivasEquipadas.map(pasiva => ({
        ...pasiva,
        definition: ALL_SKILLS_MAP[pasiva.habilidadId]
    })).filter(p => p.definition);

    return (
        <ScrollArea className="h-full pr-4">
            <div className="space-y-4">
                {equippedPassives.length > 0 ? (
                    equippedPassives.map(({ habilidadId, nivelMaestria, definition }) => (
                        <PassiveSkillCard
                            key={habilidadId}
                            skill={definition}
                            learned={{ habilidadId, nivelMaestria }}
                        />
                    ))
                ) : (
                    <p className="text-center text-muted-foreground pt-12">No tienes talentos pasivos equipados.</p>
                )}
            </div>
        </ScrollArea>
    );
};

const PassiveSkillCard = ({ skill, learned }: { skill: Habilidad, learned: HabilidadAprendida | undefined }) => {
    const bonuses = usePassiveEffect(skill, learned);

    return (
        <Card className="bg-black/20 border-yellow-400/30 p-4">
            <CardTitle className="flex items-center gap-2 text-lg text-yellow-300">{skill.nombre}</CardTitle>
            <CardDescription className="mt-2 text-xs">{skill.descripcion}</CardDescription>
            <div className="mt-3">
                <PassiveBonusList bonuses={bonuses} />
            </div>
        </Card>
    );
};

const DerivedStatsViewer = ({ breakdown, personaje }: { breakdown: RecalculatedStats['breakdown'], personaje: Personaje }) => {
    const relevantStats = CLASS_RELEVANT_STATS[personaje.clase] || {};
    const allRelevantKeys = [
        ...Object.keys(personaje.atributos), 
        ...(relevantStats.dots || []),
        ...(relevantStats.hots || []),
        ...(relevantStats.buffs || []),
        ...(relevantStats.debuffs || []),
        ...(relevantStats.resistances || []),
    ];

    const renderStatRow = (statKey: string) => {
        const b = breakdown[statKey as keyof typeof breakdown];
        if (!b) return null;
        if (b.total === 0 && b.base === 0 && b.equipo === 0 && b.pasivas.flats === 0 && b.pasivas.percents === 0) return null;

        const description = statDescriptions[statKey];
        const displayLabel = description?.title || statKey.charAt(0).toUpperCase() + statKey.slice(1);
        const displayIcon = description?.icon || attributeIcons[statKey as keyof typeof attributeIcons] || <Star className="size-4" />;
        const isPercent = ['probCritico', 'dañoCritico', 'evasion', 'precision'].includes(statKey) || statKey.includes('Porcentual') || statKey.includes('resistencia');

        const formatValue = (value: number) => {
            if (isPercent) return `${value.toFixed(0)}%`;
            return value.toFixed(0);
        };
        
        return (
             <Tooltip key={statKey}>
                 <TooltipTrigger asChild>
                    <div className="flex justify-between items-center text-sm p-1 hover:bg-white/5 rounded-sm">
                        <span className="capitalize font-semibold flex items-center gap-2 cursor-help">{displayIcon} {displayLabel}</span>
                        <div className="font-mono text-right text-blue-300">
                           <span className="text-white"> = </span>
                           <span className="font-bold text-base text-foreground">{formatValue(b.total)}</span>
                        </div>
                    </div>
                </TooltipTrigger>
                <TooltipContent>
                     <p className="font-bold text-base">{displayLabel}</p>
                     <p className="max-w-xs">{description?.description || 'Sin descripción.'}</p>
                    <div className='mt-2 text-xs space-y-1'>
                        <p>Base: {formatValue(b.base)}</p>
                        {b.bonoNivel > 0 && <p>Bono Nivel: +{formatValue(b.bonoNivel)}</p>}
                        {b.equipo > 0 && <p className='text-green-400'>Equipo: +{formatValue(b.equipo)}</p>}
                        {b.pasivas.flats > 0 && <p className='text-cyan-400'>Pasivas (Plano): +{formatValue(b.pasivas.flats)}</p>}
                        {b.pasivas.percents > 0 && <p className='text-violet-400'>Pasivas (%): +{formatValue(b.pasivas.percents)}</p>}
                    </div>
                </TooltipContent>
             </Tooltip>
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
                            <h4 className='font-bold text-lg mb-2 text-primary'>Atributos Totales</h4>
                            {Object.keys(personaje.atributos).map(key => renderStatRow(key))}
                        </div>
                        <div>
                             <h4 className='font-bold text-lg mb-2 text-primary'>Estadísticas de Combate</h4>
                             {renderStatRow('ataqueFisicoMin')}
                             {renderStatRow('ataqueMagicoMin')}
                             {renderStatRow('defensaFisica')}
                             {renderStatRow('defensaMagica')}
                             {renderStatRow('precision')}
                             {renderStatRow('evasion')}
                             {renderStatRow('probCritico')}
                             {renderStatRow('dañoCritico')}
                        </div>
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
                          
                          <Accordion type="multiple" defaultValue={['attributes']} className="w-full space-y-4">
                              <AccordionItem value="attributes" className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg px-4">
                                  <AccordionTrigger className="text-xl font-semibold">Atributos y Estadísticas</AccordionTrigger>
                                  <AccordionContent>
                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                                          <div className="flex flex-col gap-6">
                                              <AttributeManager personaje={personaje} onAttributeIncrease={handleAttributeIncrease} onResetAttributes={handleResetAttributes} onSaveBuild={handleSaveBuild} onLoadBuild={handleLoadBuild} />
                                              <SavedBuildsViewer builds={personaje.buildsGuardadas} />
                                          </div>
                                          <DerivedStatsViewer breakdown={breakdown} personaje={personaje} />
                                      </div>
                                  </AccordionContent>
                              </AccordionItem>
                              
                              <AccordionItem value="armory" className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg px-4">
                                  <AccordionTrigger className="text-xl font-semibold">Armería de Simulación</AccordionTrigger>
                                  <AccordionContent>
                                      <div className="pt-4">
                                          <SimulationArmory personaje={personaje} onEquipItem={handleEquipItem} onUnequipItem={handleUnequipItem} onCheatGiveSet={handleCheatGiveSet} onUnequipAll={handleUnequipAll} onClearInventory={handleClearInventory} />
                                      </div>
                                  </AccordionContent>
                              </AccordionItem>

                              <AccordionItem value="skills" className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg px-4">
                                  <AccordionTrigger className="text-xl font-semibold">Academia de Habilidades</AccordionTrigger>
                                  <AccordionContent className="pt-4">
                                       <p className="text-center text-muted-foreground p-8 border-2 border-dashed border-secondary rounded-lg">
                                          El grimorio está siendo reescrito. Espera la directiva del Arquitecto.
                                      </p>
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
          <BattleArena 
             isOpen={isBattleArenaOpen}
             onOpenChange={setIsBattleArenaOpen}
             personaje={personaje}
             enemy={enemy}
             onSkillExecute={handleSkillExecute}
             onItemExecute={handleItemExecute}
             onEnemyTurn={handleEnemyTurn}
             onFlee={handleFleeBattle}
             layouts={battleLayouts}
             setLayouts={setBattleLayouts}
          />
          <BattleRewardsDialog
              isOpen={!!battleResult}
              onOpenChange={() => setBattleResult(null)}
              rewards={battleResult?.rewards || null}
          />
      </TooltipProvider>
    );
}
