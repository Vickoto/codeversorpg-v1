/**
 * @fileOverview El Crisol de Pruebas (v362.0 - El Sello Sintáctico).
 * Se corrige un error de sintaxis al completar las definiciones de array que
 * estaban abiertas, restaurando la funcionalidad del componente `DerivedStatsViewer`.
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BattleRewardsDialog } from './battle-rewards-dialog';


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
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { useIsMobile } from '@/hooks/use-mobile';
import { NOVICE_DAGGER } from '@/lib/data/items/equipment';
import { calculateSkillDamage, calculateDotHocPower } from '@/lib/combat';


const SkillDetailsContent = ({ skill }: { skill: Habilidad }) => {
    const dotHocDisplayPowers = (skill: Habilidad) => {
        return skill.efectosSecundarios?.filter(e => e.tipo === 'DoT' || e.tipo === 'HoT');
    };

    return (
         <div className="space-y-3 p-4">
            <h4 className="font-bold text-lg text-primary">{skill.nombre}</h4>
            <p className="text-sm text-muted-foreground">{skill.descripcion}</p>
            <Separator />
            <div className="text-xs space-y-1">
                {skill.escalaCon && skill.escalaCon.length > 0 && (
                    <p><strong>Escala con:</strong> {skill.escalaCon.map(s => `${s.atributo} (x${s.modificador})`).join(', ')}</p>
                )}
                 {dotHocDisplayPowers(skill)?.map((efecto, index) => (
                    <p key={index} className="mt-1">
                        <strong>Efecto:</strong> {efecto.probabilidad * 100}% de aplicar {' '}
                        <span className='font-bold text-primary'>{efecto.efectoId}</span> por {efecto.duracion} turnos.
                    </p>
                ))}
                <p><strong>Coste:</strong> {skill.costeMana ? `${skill.costeMana} Maná` : skill.costeEnergia ? `${skill.costeEnergia} Energía` : skill.reutilizacionEnTurnos ? `${skill.reutilizacionEnTurnos} Turnos` : 'N/A'}</p>
            </div>
        </div>
    )
};


const DetailProvider = ({ title, content, children }: { title: string, content: React.ReactNode, children: React.ReactNode }) => {
    const isMobile = useIsMobile();
    const Provider = isMobile ? Dialog : Tooltip;
    const Trigger = isMobile ? DialogTrigger : TooltipTrigger;
    const Content = isMobile ? DialogContent : TooltipContent;

    return (
        <Provider>
            <Trigger asChild>{children}</Trigger>
            <Content>
                {isMobile ? (
                    <>
                        <DialogHeader>
                            <DialogTitle>{title}</DialogTitle>
                        </DialogHeader>
                        {content}
                    </>
                ) : (
                    <>
                        <p className="font-bold text-base">{title}</p>
                        {content}
                    </>
                )}
            </Content>
        </Provider>
    );
};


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
        <Card className='bg-secondary/30 h-full flex flex-col'>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><BarChart3 />Espejo del Alma</CardTitle>
                <CardDescription>El poder real de tu Maniquí, calculado con equipo y pasivas.</CardDescription>
                <div className="space-y-3 pt-2">
                     <TooltipProvider>
                        <div className="grid gap-2">
                             <div className="flex items-center gap-2">
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <div className='text-red-400'><HeartPulse className="size-6"/></div>
                                    </TooltipTrigger>
                                    <TooltipContent><p>HP: {Math.round(hpPercentage)}%</p></TooltipContent>
                                </Tooltip>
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
                            </div>
                           
                            {isMagicClass && (
                                <div className="flex items-center gap-2">
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <div className='text-blue-400'><SparklesIcon className="size-6"/></div>
                                        </TooltipTrigger>
                                        <TooltipContent><p>Maná: {Math.round(manaPercentage)}%</p></TooltipContent>
                                    </Tooltip>
                                    <div className="relative w-full">
                                        <Progress value={manaPercentage} className="h-6 [&>div]:bg-blue-600" />
                                        <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white [text-shadow:0_0_4px_black]">
                                            {Math.ceil(personaje.statsDerivadas.manaActual)} / {personaje.statsDerivadas.manaMax}
                                        </span>
                                    </div>
                                </div>
                            )}

                             {isPhysicalClass && (
                                <div className="flex items-center gap-2">
                                     <Tooltip>
                                        <TooltipTrigger asChild>
                                            <div className='text-yellow-400'><Hammer className="size-6"/></div>
                                        </TooltipTrigger>
                                        <TooltipContent><p>Energía: {Math.round(energyPercentage)}%</p></TooltipContent>
                                    </Tooltip>
                                    <div className="relative w-full">
                                        <Progress value={energyPercentage} className="h-6 [&>div]:bg-yellow-500" />
                                        <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white [text-shadow:0_0_4px_black]">
                                            {Math.ceil(personaje.statsDerivadas.energiaActual)} / {personaje.statsDerivadas.energiaMax}
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>
                     </TooltipProvider>
                </div>
            </CardHeader>
            <CardContent className='flex-grow min-h-0'>
                <ScrollArea className="h-full pr-2">
                    <TooltipProvider>
                        <div className="space-y-4">
                            <div>
                                <h4 className='font-bold text-lg mb-2 text-primary'>Atributos Totales</h4>
                                {Object.keys(personaje.atributos).map(key => {
                                    const attrKey = key as keyof Personaje['atributos'];
                                    const breakdownInfo = breakdown[attrKey];
                                    if(!breakdownInfo) return null;
                                    return (
                                        <div key={attrKey} className="flex justify-between items-center text-sm p-1">
                                            <span className="font-semibold capitalize flex items-center gap-2">
                                                {attributeIcons[attrKey]} {key}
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
                            <Accordion type="multiple" defaultValue={[]} className="w-full space-y-2">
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
                    </TooltipProvider>
                </ScrollArea>
            </CardContent>
        </Card>
    );
};

const ActiveSkillsTestBench = ({ personaje, totalAttributes }: { personaje: Personaje, totalAttributes: any }) => {
    const skillGroups = useMemo(() => {
        const activeSkills = personaje.habilidadesAprendidas
            .map(learned => ({ ...ALL_SKILLS_MAP[learned.habilidadId], learnedInfo: learned }))
            .filter(skill => skill && skill.tipo !== 'Pasiva');
        
        return {
            damage: activeSkills.filter(s => s.tipo?.startsWith('Daño') || s.tipo === 'Ultimate'),
            buff: activeSkills.filter(s => s.tipo === 'Buff'),
            debuff: activeSkills.filter(s => s.tipo === 'Debuff'),
            support: activeSkills.filter(s => s.tipo === 'Curación'),
        };
    }, [personaje.habilidadesAprendidas]);

    const renderSkillList = (skills: (Habilidad & { learnedInfo: HabilidadAprendida })[]) => (
        <ScrollArea className="h-[22rem]">
            <div className="space-y-3 pr-4">
                {skills.length > 0 ? skills.map(skill => {
                    const power = calculateSkillDamage(personaje, skill, skill.learnedInfo, totalAttributes);
                    const dotPowers = calculateDotHocPower(personaje, skill);
                    
                    return (
                        <div key={skill.id} className="p-3 rounded-md bg-background/30 border border-transparent hover:border-primary/30">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="font-semibold">{skill.nombre} <span className="text-xs text-muted-foreground">(Nv. {skill.learnedInfo.nivelMaestria})</span></p>
                                    <p className="text-xs text-muted-foreground">{skill.descripcion}</p>
                                </div>
                                <div className='text-right'>
                                     {skill.costeMana && <p className="text-xs text-blue-400">{skill.costeMana} Maná</p>}
                                     {skill.costeEnergia && <p className="text-xs text-yellow-400">{skill.costeEnergia} Energía</p>}
                                     {skill.reutilizacionEnTurnos && <p className="text-xs text-purple-400">{skill.reutilizacionEnTurnos} Turnos</p>}
                                </div>
                            </div>
                            <Separator className="my-2 bg-white/10" />
                            <div className="flex justify-between items-center text-sm">
                                <span className='font-semibold'>Poder Actual:</span>
                                <span className="font-bold text-lg text-glow-primary">{power}</span>
                            </div>
                            {dotPowers && dotPowers.map(dot => (
                                 <div key={dot.id} className="flex justify-between items-center text-xs mt-1">
                                    <span>{dot.name} (DoT):</span>
                                    <span className={`font-bold ${dot.type === 'DoT' ? 'text-orange-400' : 'text-green-400'}`}>{dot.power} / turno</span>
                                </div>
                            ))}
                        </div>
                    );
                }) : <p className="text-center text-muted-foreground py-8">Ninguna habilidad de este tipo aprendida.</p>}
            </div>
        </ScrollArea>
    );

    return (
        <Card className='bg-secondary/30 h-full flex flex-col'>
            <CardHeader>
                <CardTitle>Arsenal Táctico</CardTitle>
                <CardDescription>Clasificación de tus habilidades activas aprendidas.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
                 <Tabs defaultValue="damage" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="damage"><Swords /><span className="hidden sm:inline ml-2">Daño</span></TabsTrigger>
                        <TabsTrigger value="buff"><ShieldAlert /><span className="hidden sm:inline ml-2">Buffs</span></TabsTrigger>
                        <TabsTrigger value="debuff"><Bone /><span className="hidden sm:inline ml-2">Debuffs</span></TabsTrigger>
                        <TabsTrigger value="support"><Heart /><span className="hidden sm:inline ml-2">Soporte</span></TabsTrigger>
                    </TabsList>
                    <TabsContent value="damage" className="mt-4">{renderSkillList(skillGroups.damage)}</TabsContent>
                    <TabsContent value="buff" className="mt-4">{renderSkillList(skillGroups.buff)}</TabsContent>
                    <TabsContent value="debuff" className="mt-4">{renderSkillList(skillGroups.debuff)}</TabsContent>
                    <TabsContent value="support" className="mt-4">{renderSkillList(skillGroups.support)}</TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
};


const PassiveSkillsTestBench = ({ personaje }: { personaje: Personaje }) => {
    return (
        <Card className='bg-secondary/30 h-full flex flex-col'>
            <CardHeader>
                <CardTitle>Talentos Pasivos Activos</CardTitle>
                <CardDescription>Los talentos que moldean tu poder de forma permanente.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
                <ScrollArea className="h-48">
                    <div className="space-y-2 pr-4">
                        {personaje.habilidadesPasivasEquipadas.length > 0 ? (
                            personaje.habilidadesPasivasEquipadas.map(pasiva => {
                                const skillDef = ALL_SKILLS_MAP[pasiva.habilidadId];
                                if (!skillDef) return null;
                                
                                let displayValue: string | number = '';
                                let displayLabel = 'Efecto';

                                if (skillDef.id === 'skill-mage-fire-passive-1') {
                                    displayLabel = 'Daño por Quemadura';
                                    displayValue = `${personaje.statsDerivadas.dañoQuemaduraPorTurno} / turno`;
                                } else {
                                     const masterIndex = pasiva.nivelMaestria - 1;
                                     if(skillDef.stats) {
                                         const statKey = Object.keys(skillDef.stats)[0];
                                         const progressionArray = skillDef.stats[statKey as keyof typeof skillDef.stats];
                                         if(Array.isArray(progressionArray)) {
                                             const rawValue = progressionArray[Math.min(masterIndex, progressionArray.length - 1)];
                                             displayValue = `${typeof rawValue === 'number' && rawValue > 0 && !String(rawValue).includes('%') ? '+' : ''}${rawValue}`;
                                             displayLabel = `Bono ${statKey.charAt(0).toUpperCase() + statKey.slice(1)}`;
                                         }
                                     }
                                }

                                return (
                                    <div key={pasiva.habilidadId} className="flex justify-between items-center p-2 rounded-md bg-background/50">
                                        <div>
                                            <p className="font-semibold">{skillDef.nombre} <span className="text-xs text-muted-foreground">(Nv. {pasiva.nivelMaestria})</span></p>
                                            <p className="text-sm font-bold text-primary">{displayLabel}: <span className='text-white'>{displayValue}</span></p>
                                        </div>
                                        <DetailProvider title={skillDef.nombre} content={<SkillDetailsContent skill={skillDef}/>}>
                                            <Button variant="ghost" size="icon"><HelpCircle className="size-4" /></Button>
                                        </DetailProvider>
                                    </div>
                                )
                            })
                        ) : (
                            <p className="text-center text-muted-foreground pt-12">No tienes talentos pasivos activos.</p>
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
        personaje: personajeConStats,
        isLoading,
        breakdown,
        equipmentBonuses,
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
    } = useBattleLogic(personajeConStats, totalAttributes, updatePersonajeState);

    const handleSelectAdversary = (selectedEnemy: Enemy) => {
        setEnemy({ ...MONSTER_MANNEQUIN, ...selectedEnemy, hp: selectedEnemy.maxHp });
    };
    
    const handleTestRewards = () => {
        handleBattleEnd('win', INVISIBLE_DUMMY_MONSTER.battleRewards);
    };
    

    if (isLoading || !personajeConStats) {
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
                                    <span>Nivel: {personajeConStats.nivel}</span>
                                    <span className="text-primary font-bold"> / Job: {personajeConStats.job.nivelJob}</span>
                                </div>
                             </div>
                             <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" className="w-full sm:w-auto">
                                        <BookOpen className="mr-2"/>
                                        {personajeConStats.clase}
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
                        
                        <Accordion type="multiple" defaultValue={[]} className="w-full space-y-4">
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
                                                <AttributeManager personaje={personajeConStats} onAttributeIncrease={handleAttributeIncrease} onResetAttributes={handleResetAttributes} onSaveBuild={handleSaveBuild} onLoadBuild={handleLoadBuild} />
                                                <SavedBuildsViewer builds={personajeConStats.buildsGuardadas} />
                                            </div>
                                        </TabsContent>
                                        <TabsContent value="analysis" className="mt-4">
                                            <TooltipProvider>
                                                <DerivedStatsViewer personaje={personajeConStats} breakdown={breakdown} />
                                            </TooltipProvider>
                                        </TabsContent>
                                    </Tabs>
                                </AccordionContent>
                            </AccordionItem>
                            
                            <AccordionItem value="active-skills-test-bench" className="bg-black/20 border-blue-400/50 rounded-lg px-4">
                                <AccordionTrigger className="text-xl font-semibold text-blue-400">Banco de Pruebas: Habilidades Activas</AccordionTrigger>
                                <AccordionContent>
                                    <div className="pt-4">
                                        <ActiveSkillsTestBench personaje={personajeConStats} totalAttributes={totalAttributes} />
                                    </div>
                                </AccordionContent>
                            </AccordionItem>

                             <AccordionItem value="passive-skills-test-bench" className="bg-black/20 border-green-400/50 rounded-lg px-4">
                                <AccordionTrigger className="text-xl font-semibold text-green-400">Banco de Pruebas: Habilidades Pasivas</AccordionTrigger>
                                <AccordionContent>
                                     <div className="pt-4">
                                        <PassiveSkillsTestBench personaje={personajeConStats} />
                                    </div>
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="skill-academy" className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg px-4">
                                <AccordionTrigger className="text-xl font-semibold flex items-center gap-4">
                                    <span>Academia de Habilidades (Aprender/Mejorar)</span>
                                    <Badge variant="default" className="text-base">PJ: {personajeConStats.job.puntosJob}</Badge>
                                </AccordionTrigger>
                                <AccordionContent className="pt-4">
                                     <SkillAcademy 
                                        personaje={personajeConStats}
                                        onLearnSkill={handleLearnSkill}
                                        onUpgradeSkill={handleUpgradeSkill}
                                        onDowngradeSkill={handleDowngradeSkill}
                                        onForgetSkill={handleForgetSkill}
                                        onMasteryUpgrade={handleMasteryUpgrade}
                                        onMasteryDowngrade={handleMasteryDowngrade}
                                        totalAttributes={totalAttributes}
                                    />
                                </AccordionContent>
                            </AccordionItem>
                            
                            <AccordionItem value="equipment-armory" className="bg-black/20 border-white/10 rounded-lg px-4">
                                <AccordionTrigger className="text-xl font-semibold">Armería de Simulación (Equipo)</AccordionTrigger>
                                <AccordionContent>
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

                            <AccordionItem value="shop-sanctuary" className="bg-black/20 border-yellow-400/50 rounded-lg px-4">
                                <AccordionTrigger className="text-xl font-semibold text-yellow-400">Santuario de la Mercader</AccordionTrigger>
                                <AccordionContent>
                                     <div className="pt-4">
                                        <ShopHub personaje={personajeConStats} handleBuyItem={() => {}} handleSellItem={() => {}} isTestMode={true} />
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
