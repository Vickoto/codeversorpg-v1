/**
 * @fileOverview El Crisol de Pruebas (v356.0 - La Verdad Manifiesta).
 * El SkillCardComponent ha sido reparado para mostrar el poder de los bonos
 * de las habilidades pasivas, leyendo la propiedad `bono` y su `valorPorNivel`.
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
    Shield, ShieldAlert, Sparkles as SparklesIcon, TestTube2, Waves, Wind, Zap, Crosshair, Award, Star, TreasureChest, ArrowRight, Package, Eye, Handshake, ShoppingCart, MessageSquare, ScrollText, Trophy, Coins, Daga, ChevronsUpDown, Snowflake, Clock, TrendingUp, TrendingDown, Wind as WindIcon, Minus, Plus, Lock, ChevronDown, ChevronRight, GraduationCap, BookHeart, BookCopy, RotateCcw, Percent, Zap as StunIcon, Shield as ShieldIcon, MinusCircle, PlusCircle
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

const statDescriptions: Record<string, { title: string, description: string, icon: React.ReactNode }> = {
    resistenciaVeneno: { title: "Res. Veneno", description: "Reduce la probabilidad y el daño del veneno.", icon: <Leaf/> },
    resistenciaParalisis: { title: "Res. Parálisis", description: "Reduce la probabilidad de ser aturdido o paralizado.", icon: <Zap/> },
    resistenciaPetrificacion: { title: "Res. Petrificación", description: "Reduce la probabilidad de ser petrificado.", icon: <Shield/> },
    resistenciaSangrado: { title: "Res. Sangrado", description: "Reduce el daño por sangrado.", icon: <Droplets/> },
    resistenciaQuemadura: { title: "Res. Quemadura", description: "Reduce el daño de quemaduras.", icon: <Flame/> },
    resistenciaSilencio: { title: "Res. Silencio", description: "Reduce la probabilidad de ser silenciado.", icon: <MessageSquare/> },
    resistenciaCeguera: { title: "Res. Ceguera", description: "Reduce la probabilidad de ser cegado.", icon: <Eye/> },
    resistenciaConfusion: { title: "Res. Confusión", description: "Reduce la probabilidad de ser confundido.", icon: <HelpCircle/> },
    resistenciaSueño: { title: "Res. Sueño", description: "Reduce la probabilidad de ser dormido.", icon: <Clock/> },
    resistenciaMaldicion: { title: "Res. Maldición", description: "Reduce el efecto de las maldiciones.", icon: <Bone/> },
    resistenciaAturdimiento: { title: "Res. Aturdimiento", description: "Reduce la probabilidad de ser aturdimiento.", icon: <Zap/> },

    dañoQuemaduraPorTurno: { title: "Daño Quemadura", description: "Daño de fuego infligido cada turno.", icon: <Flame/> },
    dañoVenenoPorTurno: { title: "Daño Veneno", description: "Daño de veneno infligido cada turno.", icon: <Leaf/> },
    dañoSangradoPorTurno: { title: "Daño Sangrado", description: "Daño físico infligido cada turno.", icon: <Droplets/> },
    dañoCorrupcionArcanaPorTurno: { title: "Corrupción Arcana", description: "Daño arcano que drena recursos.", icon: <ShieldAlert/> },
    dañoMaldicionNecroticaPorTurno: { title: "Maldición Necrótica", description: "Daño de sombra que reduce la curación.", icon: <Bone/> },
    dañoCongelacionProfundaPorTurno: { title: "Congelación Profunda", description: "Daño de hielo que ralentiza.", icon: <Snowflake/> },
    dañoElectrocuciónPorTurno: { title: "Electrocución", description: "Daño eléctrico que puede paralizar.", icon: <SparklesIcon/> },
    dañoCuchillaVientoPorTurno: { title: "Cuchilla de Viento", description: "Daño de viento continuo.", icon: <WindIcon/> },
    
    curacionRegeneracionVitalPorTurno: { title: "Regeneración Vital", description: "Curación de vida por turno.", icon: <Heart/> },
    restauracionManaPorTurno: { title: "Meditación Arcana", description: "Recuperación de maná por turno.", icon: <SparklesIcon/> },
    restauracionEnergiaPorTurno: { title: "Recuperación Física", description: "Recuperación de energía por turno.", icon: <Hammer/> },
    escudoDeLuzPorTurno: { title: "Escudo de Luz", description: "Un escudo que absorbe daño y se regenera.", icon: <Shield/> },
};


const DetailProvider = ({ title, content, children }: { title: string, content: React.ReactNode, children: React.ReactNode }) => {
    const isMobile = useIsMobile();
    const [isOpen, setIsOpen] = useState(false);

    if (isMobile) {
        return (
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild>{children}</DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{title}</DialogTitle>
                    </DialogHeader>
                    {content}
                </DialogContent>
            </Dialog>
        );
    }

    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>{children}</TooltipTrigger>
                <TooltipContent>
                    <div className="text-sm space-y-1 p-1">
                        <p className="font-bold text-base">{title}</p>
                        {content}
                    </div>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
};

const DerivedStatsViewer = ({ personaje, breakdown }: { 
    personaje: Personaje, 
    breakdown: RecalculatedStats['breakdown'], 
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
    
    const combatStatsList = [
        { key: 'hpMax', label: 'HP Máximo' },
        ...(isMagicClass ? [{ key: 'manaMax', label: 'Maná Máximo' }] : []),
        ...(isPhysicalClass ? [{ key: 'energiaMax', label: 'Energía Máxima' }] : []),
        { key: 'ataqueFisicoMin', label: 'Ataque Físico' },
        { key: 'ataqueMagicoMin', label: 'Ataque Mágico' },
        { key: 'defensaFisica', label: 'Defensa Física' },
        { key: 'defensaMagica', label: 'Defensa Mágica' },
        { key: 'precision', label: 'Precisión' },
        { key: 'evasion', label: 'Evasión' },
        { key: 'probCritico', label: 'Prob. Crítico' },
        { key: 'dañoCritico', label: 'Daño Crítico' },
    ];
    
     const bonusStatsList: { key: keyof Personaje['statsDerivadas'], label: string, icon: React.ReactNode }[] = [
        { key: 'bonoDañoFisicoPorcentual', label: 'Bono Daño Físico', icon: <Swords /> },
        { key: 'bonoDañoMagicoPorcentual', label: 'Bono Daño Mágico', icon: <SparklesIcon /> },
        { key: 'bonoCuracionPorcentual', label: 'Bono Curación', icon: <Heart /> },
        { key: 'bonoEscudoPorcentual', label: 'Bono Escudo', icon: <ShieldIcon /> },
        { key: 'aumentoDefensaFisicaPorcentual', label: 'Aumento Defensa Física', icon: <ShieldIcon /> },
        { key: 'aumentoDefensaMagicaPorcentual', label: 'Aumento Defensa Mágica', icon: <ShieldIcon /> },
        { key: 'probAturdimientoBono', label: 'Prob. Aturdimiento', icon: <StunIcon /> },
    ];
    
    const BonusStatItem = ({ statKey, label, icon }: { statKey: keyof Personaje['statsDerivadas'], label: string, icon: React.ReactNode }) => {
        const breakdownInfo = breakdown[statKey];
        if (!breakdownInfo || breakdownInfo.total === 0) return null;
        
        return (
            <div className="flex justify-between items-center text-sm p-1">
                <DetailProvider 
                    title={label}
                    content={
                        <div className="space-y-1 text-sm">
                            <p>Equipo: <span className="text-green-400">+{breakdownInfo.equipo.toFixed(0)}%</span></p>
                            <p>Pasivas: <span className="text-cyan-400">+{breakdownInfo.pasivas.toFixed(0)}%</span></p>
                        </div>
                    }
                >
                    <span className='font-semibold flex items-center gap-2 cursor-help'>{icon} {label}</span>
                </DetailProvider>
                <span className="font-mono font-bold text-cyan-300">
                   +{breakdownInfo.total.toFixed(0)}%
                </span>
            </div>
        );
    };

    const EffectsList = ({ title, keys, colorClass }: { title: string, keys: string[], colorClass: string }) => (
        keys.length > 0 && (
            <div>
                <h4 className='font-bold text-sm mb-1 text-primary'>{title}</h4>
                {keys.map(key => {
                    const value = personaje.statsDerivadas[key as keyof Personaje['statsDerivadas']] as number || 0;
                    if (value === 0) return null;
                    const info = statDescriptions[key];
                    return (
                        <div key={key} className="flex justify-between items-center text-sm p-1">
                             <DetailProvider title={info?.title || key} content={<p>{info?.description || 'Sin descripción.'}</p>}>
                                <span className='font-semibold flex items-center gap-2 cursor-help'>
                                    {info?.icon || <Star className="size-3"/>}
                                    {info?.title || key}
                                </span>
                             </DetailProvider>
                            <span className={`font-mono font-bold ${colorClass}`}>
                                {key.includes('Curacion') || key.includes('Restauracion') || key.startsWith('bono') ? '+' : ''}
                                {value.toFixed(0)} / turno
                            </span>
                        </div>
                    )
                })}
            </div>
        )
    );

    return (
        <ScrollArea className="h-auto pr-2">
                <div className="space-y-4">
                     <div className="space-y-2">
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
                        {isMagicClass && (
                            <div className="relative w-full">
                                <Progress value={manaPercentage} className="h-6 [&>div]:bg-blue-600" />
                                <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white [text-shadow:0_0_4px_black]">
                                    Maná: {Math.ceil(personaje.statsDerivadas.manaActual)} / {personaje.statsDerivadas.manaMax}
                                </span>
                            </div>
                        )}
                        {isPhysicalClass && (
                             <div className="relative w-full">
                                <Progress value={energyPercentage} className="h-6 [&>div]:bg-yellow-500" />
                                <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white [text-shadow:0_0_4px_black]">
                                    Energía: {Math.ceil(personaje.statsDerivadas.energiaActual)} / {personaje.statsDerivadas.energiaMax}
                                </span>
                            </div>
                        )}
                    </div>
                    <Accordion type="multiple" defaultValue={['total-attributes']} className="w-full space-y-2">
                         <AccordionItem value="total-attributes" className="border-none">
                            <AccordionTrigger className="text-lg font-bold text-primary bg-background/20 px-2 rounded-md hover:no-underline">Atributos Totales</AccordionTrigger>
                            <AccordionContent className="pt-2">
                                <div className="space-y-1 bg-black/20 p-2 rounded-md">
                                    {Object.keys(personaje.atributos).map(key => {
                                        const attrKey = key as keyof Personaje['atributos'];
                                        const breakdownInfo = breakdown[attrKey];
                                        if(!breakdownInfo) return null;
                                        return (
                                            <div key={attrKey} className="flex justify-between items-center text-sm p-1">
                                                <span className="font-semibold capitalize flex items-center gap-2">
                                                    {attributeIcons[attrKey]} {attrKey}
                                                </span>
                                                <DetailProvider 
                                                    title={`Desglose de ${attrKey.charAt(0).toUpperCase() + attrKey.slice(1)}`}
                                                    content={
                                                        <div className="space-y-1 text-sm">
                                                          <p>Base: {breakdownInfo.base}</p>
                                                          {personaje.clase === 'Novato' && <p>Nivel: <span className="text-yellow-400">+{breakdownInfo.bonoNivel}</span></p>}
                                                          <p>Equipo: <span className="text-green-400">+{breakdownInfo.equipo}</span></p>
                                                          <p>Pasivas: <span className="text-cyan-400">+{breakdownInfo.pasivas}</span></p>
                                                          <Separator className="my-2"/>
                                                          <p className="font-bold">Total: {breakdownInfo.total}</p>
                                                        </div>
                                                    }
                                                >
                                                     <span className="font-mono text-right cursor-help">
                                                        <span className="font-bold text-base text-foreground">{breakdownInfo.total}</span>
                                                    </span>
                                                </DetailProvider>
                                            </div>
                                        )
                                    })}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                        
                        <AccordionItem value="combat-stats" className="border-none">
                            <AccordionTrigger className="text-lg font-bold text-primary bg-background/20 px-2 rounded-md hover:no-underline">Estadísticas de Combate</AccordionTrigger>
                            <AccordionContent className="pt-2">
                               <div className="space-y-1 bg-black/20 p-2 rounded-md">
                                    {combatStatsList.map(stat => {
                                         const breakdownInfo = breakdown[stat.key as keyof typeof breakdown];
                                         if (!breakdownInfo) return null;
                                         let displayValue = breakdownInfo.total.toFixed(0);
                                         
                                         if (stat.label.includes('Ataque')) {
                                            const maxKey = stat.key.replace('Min', 'Max') as keyof RecalculatedStats['breakdown'];
                                            const maxBreakdown = breakdown[maxKey];
                                            displayValue = `${breakdownInfo.total.toFixed(0)} - ${(maxBreakdown?.total || breakdownInfo.total).toFixed(0)}`;
                                         } else if (stat.label.includes('%') || stat.label.includes('Prob')) {
                                             displayValue += '%';
                                         }
                                         
                                         return (
                                            <div key={stat.key} className="flex justify-between items-center text-sm p-1">
                                                <span className='font-semibold flex items-center gap-1'>{stat.label}</span>
                                                <DetailProvider
                                                    title={`Desglose de ${stat.label}`}
                                                    content={
                                                        <div className="space-y-1 text-sm">
                                                          <p>Base: {breakdownInfo.base.toFixed(0)}</p>
                                                          <p>Equipo: <span className="text-green-400">+{breakdownInfo.equipo.toFixed(0)}</span></p>
                                                          <p>Pasivas: <span className="text-cyan-400">+{breakdownInfo.pasivas.toFixed(0)}</span></p>
                                                          {breakdownInfo.bonoNivel > 0 && <p>Nivel: <span className="text-yellow-400">+{breakdownInfo.bonoNivel.toFixed(0)}</span></p>}
                                                        </div>
                                                    }
                                                >
                                                     <span className="font-mono text-right cursor-help font-bold">
                                                        {displayValue}
                                                    </span>
                                                </DetailProvider>
                                            </div>
                                         )
                                    })}
                               </div>
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="bonuses" className="border-none">
                            <AccordionTrigger className="text-lg font-bold text-primary bg-background/20 px-2 rounded-md hover:no-underline">Bonificaciones Pasivas (%)</AccordionTrigger>
                            <AccordionContent className="pt-2">
                                <div className="space-y-2 bg-black/20 p-2 rounded-md">
                                    {bonusStatsList.map(stat => (
                                        <BonusStatItem key={stat.key} statKey={stat.key} label={stat.label} icon={stat.icon} />
                                    ))}
                                    {bonusStatsList.every(stat => (breakdown[stat.key as keyof typeof breakdown]?.total || 0) === 0) && (
                                        <p className="text-sm text-center text-muted-foreground p-4">Ninguna bonificación porcentual activa.</p>
                                    )}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                        
                        <AccordionItem value="effects" className="border-none">
                            <AccordionTrigger className="text-lg font-bold text-primary bg-background/20 px-2 rounded-md hover:no-underline">Efectos Relevantes (DoTs/HoTs)</AccordionTrigger>
                             <AccordionContent className="pt-2">
                                <div className="space-y-3 bg-black/20 p-2 rounded-md">
                                    <EffectsList title="Daño por Turno (DoTs)" keys={relevantStats.dots} colorClass="text-red-400"/>
                                    <EffectsList title="Curación por Turno (HoTs)" keys={relevantStats.hots} colorClass="text-green-400"/>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                         <AccordionItem value="resistances" className="border-none">
                            <AccordionTrigger className="text-lg font-bold text-primary bg-background/20 px-2 rounded-md hover:no-underline">Resistencias</AccordionTrigger>
                            <AccordionContent className="pt-2">
                                 <div className="space-y-1 bg-black/20 p-2 rounded-md">
                                    {relevantStats.resistances.map((key: keyof Personaje['statsDerivadas']) => {
                                        const value = personaje.statsDerivadas[key] as number || 0;
                                        if (value === 0) return null;
                                        const info = statDescriptions[key as string];
                                        return (
                                            <div key={key} className="flex justify-between items-center text-sm p-1">
                                                <DetailProvider title={info?.title || key} content={<p>{info?.description || 'Sin descripción.'}</p>}>
                                                    <span className='font-semibold flex items-center gap-2 cursor-help'>
                                                        {info?.icon || <Shield/>} {info?.title || key}
                                                    </span>
                                                </DetailProvider>
                                                <span className="font-mono font-bold">{value}%</span>
                                            </div>
                                        )
                                    })}
                                    {relevantStats.resistances.length === 0 && (
                                        <p className="text-sm text-center text-muted-foreground p-4">Esta clase no se especializa en resistencias.</p>
                                    )}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>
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
                             <AccordionItem value="attributes" className="bg-black/20 border-white/10 rounded-lg px-4">
                                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                                    <div className="flex items-center gap-4">
                                        <Award /> Santuario de Atributos
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="pt-4 space-y-4">
                                    <AttributeManager personaje={personajeConStats} onAttributeIncrease={handleAttributeIncrease} onResetAttributes={handleResetAttributes} onSaveBuild={handleSaveBuild} onLoadBuild={handleLoadBuild} />
                                    <SavedBuildsViewer builds={personajeConStats.buildsGuardadas} />
                                </AccordionContent>
                            </AccordionItem>
                            
                            <AccordionItem value="mirror" className="bg-black/20 border-white/10 rounded-lg px-4">
                                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                                    <div className="flex items-center gap-4">
                                        <BarChart3 /> Espejo del Alma
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="pt-4">
                                     <DerivedStatsViewer personaje={personajeConStats} breakdown={breakdown}/>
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
                                <AccordionTrigger className="text-xl font-semibold text-cyan-400 hover:no-underline">Santuario de Pruebas</AccordionTrigger>
                                <AccordionContent>
                                    <div className="pt-4 flex flex-col items-center gap-4">
                                        <p className="text-center text-muted-foreground">Entornos de prueba aislados para mecánicas específicas.</p>
                                        <Button onClick={handleTestRewards}>Probar Diálogo de Recompensas</Button>
                                    </div>
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="merchant-test" className="bg-black/20 border-yellow-400/50 rounded-lg px-4">
                                <AccordionTrigger className="text-xl font-semibold text-yellow-400 hover:no-underline">Santuario de la Mercader</AccordionTrigger>
                                <AccordionContent className="pt-4">
                                    <ShopHub personaje={personajeConStats} handleBuyItem={handleBuyItem} handleSellItem={handleSellItem} isTestMode={true}/>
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
