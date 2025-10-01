/**
 * @fileOverview El Crisol de Pruebas (v325.0 - El Espejo Restaurado).
 * Se corrige la lógica de acceso al desglose de atributos en `DerivedStatsViewer`.
 */
'use client';

import React, { useState, useMemo, useCallback } from 'react';
import type { Personaje, EquipmentItem, LayoutState, Enemy, BattleLogEntry, InventoryItem, DamageType, Habilidad, HabilidadAprendida, RecalculatedStats, StatBreakdown } from '@/lib/types';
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
    Shield, ShieldAlert, Sparkles as SparklesIcon, TestTube2, Waves, Wind, Zap, Crosshair, Award, Star, TreasureChest, ArrowRight, Package, Eye, Handshake, ShoppingCart, MessageSquare, ScrollText, Trophy, Coins, Dagger, ChevronsUpDown, Snowflake, Clock, TrendingUp, TrendingDown, Wind as WindIcon, Minus, Plus, Lock, ChevronDown, ChevronRight, GraduationCap, BookHeart, BookCopy, RotateCcw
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BattleRewardsDialog } from './battle-rewards-dialog';


import { SOULS } from '@/lib/data/test/personajes/souls';

import { attributeIcons } from '@/lib/icons';
import { CLASS_RELEVANT_STATS } from '@/lib/data/classes';


import { MONSTER_MANNEQUIN, INFERNAL_DRAGON_DUMMY, GOBLIN_DUMMY, INVISIBLE_DUMMY_MONSTER } from '@/lib/data/monsters/test';


import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';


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
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { useIsMobile } from '@/hooks/use-mobile';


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

const DerivedStatsViewer = ({ personaje, breakdown, totalAttributes, noviceLevelBonuses }: { 
    personaje: Personaje, 
    breakdown: RecalculatedStats['breakdown'], 
    totalAttributes: RecalculatedStats['totalAttributes'],
    noviceLevelBonuses: RecalculatedStats['noviceLevelBonuses']
}) => {
    
    const relevantStats = CLASS_RELEVANT_STATS[personaje.clase] || { dots: [], hots: [], buffs: [], debuffs: [], resistances: [] };

    const isMagicClass = ['Mago', 'Sacerdote'].includes(personaje.clase);
    const isPhysicalClass = ['Guerrero', 'Asesino', 'Guardabosques'].includes(personaje.clase);
    
    const hpPercentage = (personaje.statsDerivadas.hpActual / personaje.statsDerivadas.hpMax) * 100;
    const manaPercentage = (personaje.statsDerivadas.manaMax > 0) ? (personaje.statsDerivadas.manaActual / personaje.statsDerivadas.manaMax) * 100 : 0;
    const energyPercentage = (personaje.statsDerivadas.energiaMax > 0) ? (personaje.statsDerivadas.energiaActual / personaje.statsDerivadas.energiaMax) * 100 : 0;
    const shieldPercentage = (personaje.statsDerivadas.hpMax > 0 && personaje.statsDerivadas.escudo > 0) 
        ? (personaje.statsDerivadas.escudo / personaje.statsDerivadas.hpMax) * 100 
        : 0;

    const combatStats = [
        { label: 'Ataque Físico', value: `${personaje.statsDerivadas.ataqueFisicoMin}-${personaje.statsDerivadas.ataqueFisicoMax}`, tooltip: 'Daño de ataques físicos. Escala con Fuerza.' },
        { label: 'Ataque Mágico', value: `${personaje.statsDerivadas.ataqueMagicoMin}-${personaje.statsDerivadas.ataqueMagicoMax}`, tooltip: 'Daño de hechizos. Escala con Inteligencia.' },
        { label: 'Defensa Física', value: personaje.statsDerivadas.defensaFisica, tooltip: 'Reduce el daño físico recibido. Escala con Constitución.' },
        { label: 'Defensa Mágica', value: personaje.statsDerivadas.defensaMagica, tooltip: 'Reduce el daño mágico recibido. Escala con Inteligencia.' },
        { label: 'Precisión', value: `${personaje.statsDerivadas.precision}%`, tooltip: 'Probabilidad de acertar. Escala con Destreza.' },
        { label: 'Evasión', value: `${personaje.statsDerivadas.evasion}%`, tooltip: 'Probabilidad de esquivar. Escala con Agilidad.' },
        { label: 'Prob. Crítico', value: `${personaje.statsDerivadas.probCritico}%`, tooltip: 'Probabilidad de golpe crítico. Escala con Destreza y Suerte.' },
        { label: 'Daño Crítico', value: `${personaje.statsDerivadas.dañoCritico}%`, tooltip: 'Multiplicador de daño en golpe crítico. Escala con Destreza.' },
        { label: 'Vel. Ataque', value: personaje.statsDerivadas.velocidadAtaque.toFixed(2), tooltip: 'Frecuencia de ataques. Escala con Agilidad.' },
        { label: 'Pasos', value: personaje.statsDerivadas.pasos, tooltip: 'Movimiento en el mapa. Escala con Constitución.' },
    ];

    return (
        <ScrollArea className="h-auto pr-2">
            <TooltipProvider>
                <div className="space-y-4">
                    <Accordion type="multiple" defaultValue={['total-attributes', 'resources']}>
                         <AccordionItem value="total-attributes" className="border-none">
                            <AccordionTrigger className="text-lg font-bold text-primary bg-background/20 px-2 rounded-md">Atributos Totales</AccordionTrigger>
                            <AccordionContent className="pt-2">
                                <div className="space-y-1">
                                    {Object.keys(personaje.atributos).map(key => {
                                        const attrKey = key as keyof Personaje['atributos'];
                                        const breakdownInfo = breakdown[attrKey];
                                        if (!breakdownInfo) return null;
                                        return (
                                            <div key={attrKey} className="flex justify-between items-center text-sm p-1">
                                                <span className="font-semibold capitalize flex items-center gap-2">
                                                    {attributeIcons[attrKey]} {attrKey}
                                                </span>
                                                <Tooltip>
                                                    <TooltipTrigger asChild>
                                                        <span className="font-mono text-right cursor-help">
                                                            {breakdownInfo.base} 
                                                            <span className="text-green-400"> (+{breakdownInfo.equipo + breakdownInfo.pasivas + breakdownInfo.bonoNivel})</span> 
                                                            {' = '}
                                                            <span className="font-bold text-base text-foreground">{breakdownInfo.total}</span>
                                                        </span>
                                                    </TooltipTrigger>
                                                    <TooltipContent>
                                                        <p>Base: {breakdownInfo.base}</p>
                                                        <p>Equipo: {breakdownInfo.equipo}</p>
                                                        <p>Pasivas: {breakdownInfo.pasivas}</p>
                                                        <p>Nivel: {breakdownInfo.bonoNivel}</p>
                                                    </TooltipContent>
                                                </Tooltip>
                                            </div>
                                        )
                                    })}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="resources" className="border-none">
                            <AccordionTrigger className="text-lg font-bold text-primary bg-background/20 px-2 rounded-md">Recursos y Vitalidad</AccordionTrigger>
                            <AccordionContent className="pt-2 space-y-2">
                                <div className="space-y-2">
                                    <Tooltip>
                                        <TooltipTrigger className="w-full">
                                            <div className="relative w-full">
                                                <Progress value={hpPercentage} className="h-6 [&>div]:bg-red-600" />
                                                {personaje.statsDerivadas.escudo > 0 && (
                                                    <Progress value={shieldPercentage} className="h-6 absolute inset-0 [&>div]:bg-slate-300 opacity-70" />
                                                )}
                                                <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white [text-shadow:0_0_4px_black]">
                                                    HP: {Math.ceil(personaje.statsDerivadas.hpActual)} / {personaje.statsDerivadas.hpMax}
                                                    {personaje.statsDerivadas.escudo > 0 && ` (+${personaje.statsDerivadas.escudo})`}
                                                </span>
                                            </div>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>HP Máximo: {breakdown.hpMax.base} (Base) + {breakdown.hpMax.equipo + breakdown.hpMax.pasivas + breakdown.hpMax.bonoNivel} (Bonos) = {breakdown.hpMax.total}</p>
                                        </TooltipContent>
                                    </Tooltip>
                                    {isMagicClass && (
                                        <Tooltip>
                                            <TooltipTrigger className="w-full">
                                                <div className="relative w-full">
                                                    <Progress value={manaPercentage} className="h-6 [&>div]:bg-blue-600" />
                                                    <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white [text-shadow:0_0_4px_black]">
                                                        Maná: {Math.ceil(personaje.statsDerivadas.manaActual)} / {personaje.statsDerivadas.manaMax}
                                                    </span>
                                                </div>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p>Maná Máximo: {breakdown.manaMax.base} (Base) + {breakdown.manaMax.equipo + breakdown.manaMax.pasivas + breakdown.manaMax.bonoNivel} (Bonos) = {breakdown.manaMax.total}</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    )}
                                    {isPhysicalClass && (
                                        <Tooltip>
                                            <TooltipTrigger className="w-full">
                                                <div className="relative w-full">
                                                    <Progress value={energyPercentage} className="h-6 [&>div]:bg-yellow-500" />
                                                    <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white [text-shadow:0_0_4px_black]">
                                                        Energía: {Math.ceil(personaje.statsDerivadas.energiaActual)} / {personaje.statsDerivadas.energiaMax}
                                                    </span>
                                                </div>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p>Energía Máxima: {breakdown.energiaMax.base} (Base) + {breakdown.energiaMax.equipo + breakdown.energiaMax.pasivas + breakdown.energiaMax.bonoNivel} (Bonos) = {breakdown.energiaMax.total}</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    )}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="combat-stats" className="border-none">
                            <AccordionTrigger className="text-lg font-bold text-primary bg-background/20 px-2 rounded-md">Estadísticas de Combate</AccordionTrigger>
                            <AccordionContent className="pt-2">
                               <div className="space-y-1">
                                    {combatStats.map(stat => (
                                         <div key={stat.label} className="flex justify-between items-center text-sm p-1">
                                            <Tooltip>
                                                <TooltipTrigger asChild>
                                                    <span className="font-semibold capitalize flex items-center gap-2 cursor-help">
                                                        {stat.label} <HelpCircle className="size-3 text-muted-foreground"/>
                                                    </span>
                                                </TooltipTrigger>
                                                <TooltipContent><p>{stat.tooltip}</p></TooltipContent>
                                            </Tooltip>
                                            <span className="font-mono font-bold text-base text-foreground">{stat.value}</span>
                                         </div>
                                    ))}
                               </div>
                            </AccordionContent>
                        </AccordionItem>
                         <AccordionItem value="bonuses" className="border-none">
                            <AccordionTrigger className="text-lg font-bold text-primary bg-background/20 px-2 rounded-md">Bonificaciones y Efectos</AccordionTrigger>
                            <AccordionContent className="pt-2">
                                <p className="text-xs text-center text-muted-foreground p-4">Aquí se mostrarán las bonificaciones porcentuales y efectos especiales.</p>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="effects" className="border-none">
                            <AccordionTrigger className="text-lg font-bold text-primary bg-background/20 px-2 rounded-md">Efectos Relevantes (DoTs/HoTs)</AccordionTrigger>
                            <AccordionContent className="pt-2">
                               <p className="text-xs text-center text-muted-foreground p-4">Aquí se mostrarán los DoTs, HoTs y otros efectos relevantes para {personaje.clase}.</p>
                            </AccordionContent>
                        </AccordionItem>
                         <AccordionItem value="resistances" className="border-none">
                            <AccordionTrigger className="text-lg font-bold text-primary bg-background/20 px-2 rounded-md">Resistencias</AccordionTrigger>
                            <AccordionContent className="pt-2">
                                <p className="text-xs text-center text-muted-foreground p-4">Aquí se mostrarán las resistencias a estados alterados.</p>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>

                </div>
            </TooltipProvider>
        </ScrollArea>
    );
};

export function TrainingDashboard({ view: initialView = 'builder', activeZone }: { view?: string, activeZone?: any }) {
    const [view, setView] = useState(initialView);
    const [isTestDialogOpen, setIsTestDialogOpen] = useState(false);
    const [testRewards, setTestRewards] = useState<any>(null);
    const { notify } = useNotification();
    
    const {
        personaje: personajeConStats,
        isLoading,
        breakdown,
        totalAttributes,
        noviceLevelBonuses,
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
        handleBuyItem,
        handleSellItem,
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
    } = useBattleLogic(personajeConStats, totalAttributes, updatePersonajeState);

    const handleSelectAdversary = (selectedEnemy: Enemy) => {
        setEnemy({ ...MONSTER_MANNEQUIN, ...selectedEnemy, hp: selectedEnemy.maxHp });
    };

    const handleTestRewards = () => {
        setTestRewards({
            xp: { current: 50, max: 100 },
            jobXp: { current: 75, max: 100 },
            masteryXp: { name: 'Ignis.Pro', current: 30, max: 100 },
            codex: 250,
            loot: [{ name: 'Daga de Novato' }],
        });
        setIsTestDialogOpen(true);
    };

    if (isLoading || !personajeConStats || !breakdown) {
        return <div className="flex min-h-screen flex-col items-center justify-center">...Cargando Sala de Guerra...</div>;
    }
    
    return (
        <div className="w-full max-w-screen-2xl mx-auto p-4 md:p-6 space-y-6">

            <BattleArena 
                isOpen={isBattleArenaOpen}
                onOpenChange={setIsBattleArenaOpen}
                personaje={personajeConStats}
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
                    if(result && personajeConStats.statsDerivadas.hpActual - (result.damage.reduce((acc, d) => acc+d.amount,0)) <= 0) {
                        handleBattleEnd('lose');
                    }
                    return result;
                }}
                onFlee={handleFleeBattle}
                layouts={battleLayouts}
                setLayouts={setBattleLayouts}
            />

            <BattleRewardsDialog 
                isOpen={isTestDialogOpen} 
                onOpenChange={setIsTestDialogOpen}
                rewards={testRewards}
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
                            <h2 className="text-2xl font-bold text-glow-primary flex items-center gap-2"><Settings />Constructor del Héroe</h2>
                        </div>
                        
                        <Accordion type="multiple" defaultValue={['souls']} className="w-full space-y-4">
                            <AccordionItem value="souls" className="bg-black/20 border-white/10 rounded-lg px-4">
                                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                                    <div className="flex items-center gap-4">
                                        <BookHeart /> Santuario de Almas (Clase y Nivel)
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="pt-4 space-y-4">
                                     <div className="flex flex-col sm:flex-row gap-4 items-center">
                                        <p>El Maniquí está poseído por el alma de:</p>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="outline" className="w-full sm:w-auto">
                                                    {personajeConStats.clase}
                                                    <ChevronDown className="ml-2"/>
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                {Array.from(new Map([...(personajeConStats.inventario?.equipamiento?.filter((i: EquipmentItem) => i.type === 'codex') || []), ...(personajeConStats.equipo.codex ? [personajeConStats.equipo.codex] : [])].map((item: any) => [item.id, item])).values()).map((codex: EquipmentItem) => (
                                                    <DropdownMenuItem key={codex.id} onClick={() => handleClassChange(codex)}>
                                                        {codex.nombre.replace('(Prueba)', '').trim()}
                                                    </DropdownMenuItem>
                                                ))}
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                    <div className="flex flex-col sm:flex-row items-center gap-2">
                                        <Label htmlFor="char-level" className="whitespace-nowrap">Nivel Personaje:</Label>
                                        <Input id="char-level" type="number" value={charLevelInput} onChange={e => setCharLevelInput(e.target.value)} className="w-20 h-8" />
                                        <Label htmlFor="job-level" className="whitespace-nowrap">Nivel Job:</Label>
                                        <Input id="job-level" type="number" value={jobLevelInput} onChange={e => setJobLevelInput(e.target.value)} className="w-20 h-8" />
                                        <Button size="sm" onClick={handleLevelChange}><ChevronsUpDown /></Button>
                                    </div>
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="mirror" className="bg-black/20 border-white/10 rounded-lg px-4">
                                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                                    <div className="flex items-center gap-4">
                                        <BarChart3 /> Espejo del Alma
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="pt-4">
                                     <DerivedStatsViewer personaje={personajeConStats} breakdown={breakdown} totalAttributes={totalAttributes} noviceLevelBonuses={noviceLevelBonuses}/>
                                </AccordionContent>
                            </AccordionItem>
                            
                             <AccordionItem value="skill-academy" className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg px-4">
                                <AccordionTrigger className="text-xl font-semibold flex items-center gap-4">
                                    <span>Academia de Habilidades (Aprender/Mejorar)</span>
                                    <div className='flex items-center gap-2 ml-auto'>
                                        {personajeConStats.clase !== 'Novato' && (
                                            <>
                                                <Badge variant="default" className="text-base">PJ: {personajeConStats.job.puntosJob}</Badge>
                                                <TooltipProvider><Tooltip><TooltipTrigger asChild>
                                                    <Button variant="destructive" size="icon" className="size-6" onClick={(e) => {e.stopPropagation(); handleRefundAllPj();}}><RotateCcw className="size-4"/></Button>
                                                </TooltipTrigger><TooltipContent><p>Reembolsar todos los PJ</p></TooltipContent></Tooltip></TooltipProvider>
                                            </>
                                        )}
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="pt-4">
                                     <SkillAcademy 
                                        personaje={personajeConStats}
                                        onLearnSkill={handleLearnSkill}
                                        onUpgradeSkill={handleUpgradeSkill}
                                        onDowngradeSkill={handleDowngradeSkill}
                                        onForgetSkill={handleForgetSkill}
                                        totalAttributes={totalAttributes}
                                    />
                                </AccordionContent>
                            </AccordionItem>
                             <AccordionItem value="learned-skills" className="bg-black/20 border-white/10 rounded-lg px-4">
                                <AccordionTrigger className="text-xl font-semibold">Habilidades Aprendidas</AccordionTrigger>
                                <AccordionContent className="pt-4">
                                    <LearnedSkillsViewer personaje={personajeConStats} />
                                </AccordionContent>
                            </AccordionItem>
                             <AccordionItem value="equipment-armory" className="bg-black/20 border-white/10 rounded-lg px-4">
                                <AccordionTrigger className="text-xl font-semibold">Armería de Simulación (Equipo)</AccordionTrigger>
                                <AccordionContent className="pt-4">
                                    <div className="pt-4">
                                        <SimulationArmory personaje={personajeConStats} onEquipItem={handleEquipItem} onUnequipItem={handleUnequipItem} onCheatGiveSet={handleCheatGiveSet} onUnequipAll={handleUnequipAll} onClearInventory={handleClearInventory} />
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                            
                             <AccordionItem value="skill-armory" className="bg-black/20 border-white/10 rounded-lg px-4">
                                <AccordionTrigger className="text-xl font-semibold">Armería de Ultimates (Equipar)</AccordionTrigger>
                                <AccordionContent className="pt-4">
                                     <SkillArmory personaje={personajeConStats} onEquipSkill={handleEquipSkill} onUnequipSkill={handleUnequipSkill} />
                                </AccordionContent>
                            </AccordionItem>
                            
                             <AccordionItem value="dialogue-test" className="bg-black/20 border-cyan-400/50 rounded-lg px-4">
                                <AccordionTrigger className="text-xl font-semibold text-cyan-400 hover:no-underline">Santuario de Diálogos</AccordionTrigger>
                                <AccordionContent>
                                    <div className="pt-4 flex flex-col items-center gap-4">
                                        <p className="text-center text-muted-foreground">Prueba la ventana de diálogo de recompensas con datos estáticos.</p>
                                        <Button onClick={handleTestRewards}>Probar Recompensas de Victoria</Button>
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
    );
}
