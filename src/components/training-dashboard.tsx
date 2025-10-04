/**
 * @fileOverview El Crisol de Pruebas (v366.0 - La Ley del Reflejo Verdadero).
 * Se implementa la nueva arquitectura de desglose de estadísticas en
 * el 'Espejo del Alma' (DerivedStatsViewer).
 */
'use client';

import React, { useState, useMemo, useCallback } from 'react';
import type { Personaje, EquipmentItem, LayoutState, Enemy, BattleLogEntry, InventoryItem, DamageType, Habilidad, HabilidadAprendida, RecalculatedStats, StatBreakdown, Bonus } from '@/lib/types';
import { useCharacterLogic } from '@/hooks/useCharacterLogic';
import { useInventoryLogic } from '@/hooks/useInventoryLogic';
import { useSkillLogic } from '@/hooks/useSkillLogic';
import { useBattleLogic } from '@/hooks/useBattleLogic';
import { motion } from 'framer-motion';
import { useNotification } from '@/hooks/useNotification';

import { Button } from '@/components/ui/button';
import { 
    ArrowLeft, Swords, Target, Settings, BookOpen, Hammer, Search, BarChart3, 
    Bone, BrainCircuit, Droplets, Flame, Heart, HeartPulse, HelpCircle, Leaf, 
    Shield, ShieldAlert, Sparkles as SparklesIcon, TestTube2, Waves, Wind, Zap, Crosshair, Award, Star, TreasureChest, ArrowRight, Package, Eye, Handshake, ShoppingCart, MessageSquare, ScrollText, Trophy, Coins, ChevronsUpDown, Snowflake, Clock, TrendingUp, TrendingDown, Wind as WindIcon, Minus, Plus, Lock, ChevronDown, ChevronRight, GraduationCap, BookHeart, BookCopy, RotateCcw, Percent, Zap as StunIcon, Shield as ShieldIcon, MinusCircle, PlusCircle
} from 'lucide-react';
import Link from 'next/link';

import { AttributeManager } from '@/components/class-builder';
import { SimulationArmory } from '@/components/simulation-armory';
import { SkillAcademy, LearnedSkillsViewer, SkillGlossarySearch } from '@/components/skill-academy';
import { SkillArmory } from './skill-armory';
import { BattleArena } from './battle-arena';
import { ShopHub } from './shop-hub';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { BattleRewardsDialog } from './battle-rewards-dialog';
import { PassiveBonusList } from './passive-bonus-list';


import { SOULS } from '@/lib/data/test/personajes/souls';

import { recalculateStats } from '@/lib/stats';
import { attributeIcons } from '@/lib/icons';
import { CLASS_RELEVANT_STATS, statDescriptions } from '@/lib/data/classes/index.tsx';


import { MONSTER_MANNEQUIN, INFERNAL_DRAGON_DUMMY, GOBLIN_DUMMY, INVISIBLE_DUMMY_MONSTER } from '@/lib/data/monsters/test';


import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { ALL_SKILLS_MAP, ALL_SKILLS_TEST } from '@/lib/data/test/skills';

import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Input } from './ui/input';
import { SavedBuildsViewer } from './ui/../class-builder';
import { Tooltip, TooltipProvider, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useIsMobile } from '@/hooks/use-mobile';
import { NOVICE_DAGGER } from '@/lib/data/items/equipment';
import { calculateSkillDamage, calculateDotHocPower } from '@/lib/combat';


const SkillDetailsContent = ({ skill }: { skill: Habilidad }) => (
    <div className="space-y-3 p-4">
        <h4 className="font-bold text-lg text-primary">{skill.nombre}</h4>
        <p className="text-sm text-muted-foreground">{skill.descripcion}</p>
        <Separator />
        <div className="text-xs space-y-1">
            {skill.escalaCon && skill.escalaCon.length > 0 && (
                <p><strong>Escala con:</strong> {skill.escalaCon.map(s => `${s.atributo} (x${s.modificador})`).join(', ')}</p>
            )}
            <p><strong>Coste:</strong> {skill.costeMana ? `${skill.costeMana} Maná` : skill.costeEnergia ? `${skill.costeEnergia} Energía` : skill.reutilizacionEnTurnos ? `${skill.reutilizacionEnTurnos} Turnos` : 'N/A'}</p>
        </div>
    </div>
);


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

const DetailDisplay = ({ trigger, content, isMobile }: { trigger: React.ReactNode, content: React.ReactNode, isMobile: boolean }) => {
    const Provider = isMobile ? Dialog : Popover;
    const Trigger = isMobile ? DialogTrigger : PopoverTrigger;
    const Content = isMobile ? DialogContent : PopoverContent;
    
    return (
        <Provider>
            <Trigger asChild>{trigger}</Trigger>
            <Content className={isMobile ? "w-auto max-w-xs" : "w-auto max-w-sm"}>{content}</Content>
        </Provider>
    );
};

const DerivedStatsViewer = ({ personaje, breakdown, totalBonuses }: { 
    personaje: Personaje, 
    breakdown: RecalculatedStats['breakdown'], 
    totalBonuses: Record<string, number>
}) => {
    const isMobile = useIsMobile();
    
    const isMagicClass = ['Mago', 'Sacerdote'].includes(personaje.clase);
    const isPhysicalClass = ['Guerrero', 'Asesino', 'Guardabosques'].includes(personaje.clase);
    
    const hpPercentage = (personaje.statsDerivadas.hpActual / personaje.statsDerivadas.hpMax) * 100;
    const manaPercentage = (personaje.statsDerivadas.manaMax > 0) ? (personaje.statsDerivadas.manaActual / personaje.statsDerivadas.manaMax) * 100 : 0;
    const energyPercentage = (personaje.statsDerivadas.energiaMax > 0) ? (personaje.statsDerivadas.energiaActual / personaje.statsDerivadas.energiaMax) * 100 : 0;
    const shieldPercentage = (personaje.statsDerivadas.hpMax > 0 && personaje.statsDerivadas.escudo > 0) 
        ? (personaje.statsDerivadas.escudo / personaje.statsDerivadas.hpMax) * 100 
        : 0;

    const renderStatRow = (statKey: keyof Personaje['atributos'] | keyof Personaje['statsDerivadas'], label: string) => {
        const b = breakdown[statKey as keyof typeof breakdown];
        if (!b) return null;

        let displayValue = b.total.toFixed(0);
        const isRange = statKey.toString().includes('Min');
        if (isRange) {
            const maxKey = statKey.toString().replace('Min', 'Max') as keyof typeof breakdown;
            const maxBreakdown = breakdown[maxKey];
            displayValue = `${b.total.toFixed(0)} - ${(maxBreakdown?.total || b.total).toFixed(0)}`;
        } else if (label.includes('%') || label.includes('Prob')) {
            displayValue += '%';
        }
        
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
                <div className="space-y-3 pt-2">
                    <div className="grid gap-2">
                        {/* Resource Bars */}
                    </div>
                </div>
            </CardHeader>
            <CardContent className='flex-grow min-h-0'>
                <ScrollArea className="h-full pr-2">
                    <div className="space-y-4">
                        <div>
                            <h4 className='font-bold text-lg mb-2 text-primary'>Atributos Primarios</h4>
                            {Object.keys(personaje.atributos).map(key => renderStatRow(key as keyof Personaje['atributos'], key))}
                        </div>
                         <div>
                            <h4 className='font-bold text-lg mb-2 text-primary'>Estadísticas de Combate</h4>
                            {renderStatRow('hpMax', 'HP Máximo')}
                            {isMagicClass && renderStatRow('manaMax', 'Maná Máximo')}
                            {isPhysicalClass && renderStatRow('energiaMax', 'Energía Máxima')}
                            {renderStatRow('ataqueFisicoMin', 'Ataque Físico')}
                            {renderStatRow('ataqueMagicoMin', 'Ataque Mágico')}
                            {renderStatRow('defensaFisica', 'Defensa Física')}
                            {renderStatRow('defensaMagica', 'Defensa Mágica')}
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
    const [view, setView] = useState(initialView);
    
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
        handleEquipSkill,
        handleUnequipSkill,
        handleMasteryUpgrade,
        handleMasteryDowngrade,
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
              <BattleArena 
                  isOpen={isBattleArenaOpen}
                  onOpenChange={setIsBattleArenaOpen}
                  personaje={personaje}
                  enemy={enemy}
                  onSkillExecute={(skillId, targets) => {
                      const result = handleSkillExecute(skillId, targets);
                      if (result.isBattleOver) {
                          handleBattleEnd('win', enemy?.battleRewards);
                      }
                      return result;
                  }}
                  onItemExecute={handleItemExecute}
                  onEnemyTurn={() => {
                      const result = handleEnemyTurn();
                      if(result && personaje.statsDerivadas.hpActual - (result.damage.reduce((acc, d) => acc+d.amount,0)) <= 0) {
                          handleBattleEnd('lose');
                      }
                      return result;
                  }}
                  onFlee={handleFleeBattle}
                  layouts={battleLayouts}
                  setLayouts={setBattleLayouts}
              />

               <BattleRewardsDialog 
                  isOpen={!!battleResult}
                  onOpenChange={(open) => { if (!open) handleFleeBattle() }}
                  rewards={battleResult?.rewards || null}
              />

              <div className="flex justify-between items-center">
                  <div className='flex items-center gap-4'>
                      <Swords className="size-10 text-primary" />
                      <div>
                          <h1 className="text-3xl md:text-4xl font-bold text-glow-primary tracking-wider">Sala de Guerra</h1>
                          <p className="text-lg text-muted-foreground">Prepara a tus campeones. La simulación espera tus órdenes.</p>
                      </div>
                  </div>
                  <div className="flex items-center gap-2">
                      <SkillGlossarySearch />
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
                          <Accordion type="multiple" defaultValue={['attributes']} className="w-full space-y-4">
                              <AccordionItem value="architect-tools" className="bg-black/20 border-yellow-400/50 rounded-lg px-4">
                                  <AccordionTrigger className="text-xl font-semibold text-yellow-400">Herramientas del Arquitecto</AccordionTrigger>
                                  <AccordionContent>
                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                                          <div className="grid grid-cols-2 gap-2">
                                              <div className="space-y-2">
                                                  <Label htmlFor="char-level">Nivel Personaje</Label>
                                                  <Input id="char-level" type="number" value={charLevelInput} onChange={(e) => setCharLevelInput(e.target.value)} />
                                              </div>
                                               <div className="space-y-2">
                                                  <Label htmlFor="job-level">Nivel Job</Label>
                                                  <Input id="job-level" type="number" value={jobLevelInput} onChange={(e) => setJobLevelInput(e.target.value)} />
                                              </div>
                                          </div>
                                          <div className='flex flex-col gap-2'>
                                              <Button onClick={handleLevelChange} className="self-end w-full">
                                                  Aplicar Niveles
                                              </Button>
                                               <Button onClick={handleRefundAllPj} className="self-end w-full" variant="secondary">
                                                  <RotateCcw className="mr-2" />Reembolsar todos los PJ
                                              </Button>
                                          </div>
                                      </div>
                                  </AccordionContent>
                              </AccordionItem>
                               
                              <AccordionItem value="attributes" className="bg-black/20 border-white/10 rounded-lg px-4">
                                  <AccordionTrigger className="text-xl font-semibold">Atributos y Estadísticas</AccordionTrigger>
                                  <AccordionContent>
                                      <Tabs defaultValue="control" className="w-full pt-4">
                                          <TabsList className="grid w-full grid-cols-2">
                                              <TabsTrigger value="control">Forja de Atributos</TabsTrigger>
                                              <TabsTrigger value="analysis">Espejo del Alma</TabsTrigger>
                                          </TabsList>
                                          <TabsContent value="control" className="mt-4">
                                              <div className="flex flex-col gap-6">
                                                  <AttributeManager personaje={personaje} onAttributeIncrease={handleAttributeIncrease} onResetAttributes={handleResetAttributes} onSaveBuild={handleSaveBuild} onLoadBuild={handleLoadBuild} />
                                                  <SavedBuildsViewer builds={personaje.buildsGuardadas} />
                                              </div>
                                          </TabsContent>
                                          <TabsContent value="analysis" className="mt-4">
                                              <DerivedStatsViewer personaje={personaje} breakdown={breakdown} totalBonuses={totalBonuses} />
                                          </TabsContent>
                                      </Tabs>
                                  </AccordionContent>
                              </AccordionItem>
                              
                              <AccordionItem value="active-skills-test-bench" className="bg-black/20 border-blue-400/50 rounded-lg px-4">
                                  <AccordionTrigger className="text-xl font-semibold text-blue-400">Banco de Pruebas: Habilidades Activas</AccordionTrigger>
                                  <AccordionContent className="pt-4">
                                      <ActiveSkillsTestBench personaje={personaje} totalAttributes={totalAttributes} />
                                  </AccordionContent>
                              </AccordionItem>

                               <AccordionItem value="passive-skills-test-bench" className="bg-black/20 border-green-400/50 rounded-lg px-4">
                                  <AccordionTrigger className="text-xl font-semibold text-green-400">Banco de Pruebas: Talentos Pasivos</AccordionTrigger>
                                  <AccordionContent className="pt-4">
                                      <PassiveSkillsTestBench personaje={personaje} />
                                  </AccordionContent>
                              </AccordionItem>

                              <AccordionItem value="skill-academy" className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg px-4">
                                  <AccordionTrigger className="text-xl font-semibold flex items-center gap-4">
                                      <span>Academia de Habilidades (Aprender/Mejorar)</span>
                                      <Badge variant="default" className="text-base">PJ: {personaje.job.puntosJob}</Badge>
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
                              
                              <AccordionItem value="equipment-armory" className="bg-black/20 border-white/10 rounded-lg px-4">
                                  <AccordionTrigger className="text-xl font-semibold">Armería de Simulación (Equipo)</AccordionTrigger>
                                  <AccordionContent>
                                      <div className="pt-4">
                                          <SimulationArmory personaje={personaje} onEquipItem={handleEquipItem} onUnequipItem={handleUnequipItem} onCheatGiveSet={handleCheatGiveSet} onUnequipAll={handleUnequipAll} onClearInventory={handleClearInventory} />
                                      </div>
                                  </AccordionContent>
                              </AccordionItem>
                              
                               <AccordionItem value="skill-armory" className="bg-black/20 border-white/10 rounded-lg px-4">
                                  <AccordionTrigger className="text-xl font-semibold">Armería de Ultimates (Equipar)</AccordionTrigger>
                                  <AccordionContent className="pt-4">
                                       <SkillArmory personaje={personaje} onEquipSkill={handleEquipSkill} onUnequipSkill={handleUnequipSkill} />
                                  </AccordionContent>
                              </AccordionItem>
                              
                               <AccordionItem value="rewards-test-bench" className="bg-black/20 border-purple-400/50 rounded-lg px-4">
                                  <AccordionTrigger className="text-xl font-semibold text-purple-400">Santuario de Pruebas de Diálogo</AccordionTrigger>
                                  <AccordionContent>
                                      <div className="pt-4 flex flex-col items-center gap-4">
                                          <p className="text-muted-foreground text-center">Un universo paralelo para probar la interfaz de recompensas de forma aislada, sin dependencias del combate.</p>
                                          <Button onClick={handleTestRewards}>
                                              <Handshake className="mr-2" />
                                              Abrir Diálogo de Recompensas de Prueba
                                          </Button>
                                      </div>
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
