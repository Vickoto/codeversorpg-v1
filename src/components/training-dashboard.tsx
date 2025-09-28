/**
 * @fileOverview El Crisol de Pruebas (v213.0 - El Pergamino del Debuff).
 * Se imbuye a la tarjeta de habilidad con la capacidad de mostrar una descripción
 * completa de los debuffs, incluyendo nombre, valor y duración.
 */
'use client';

import React, { useState, useMemo } from 'react';
import type { Personaje, EquipmentItem, LayoutState, Enemy, BattleLogEntry, InventoryItem, DamageType, Habilidad, HabilidadAprendida, EquipmentBonuses, RecalculatedStats } from '@/lib/types';
import { useCharacterLogic } from '@/hooks/useCharacterLogic';
import { useInventoryLogic } from '@/hooks/useInventoryLogic';
import { useSkillLogic } from '@/hooks/useSkillLogic';
import { useBattleLogic } from '@/hooks/useBattleLogic';
import { motion } from 'framer-motion';

import { Button } from '@/components/ui/button';
import { 
    ArrowLeft, Swords, Target, Settings, BookOpen, Hammer, Search, BarChart3, 
    Bone, BrainCircuit, Droplets, Flame, Heart, HeartPulse, HelpCircle, Leaf, 
    Shield, ShieldAlert, Sparkles as SparklesIcon, TestTube2, Waves, Wind, Zap, Crosshair, Award, Star, TreasureChest, ArrowRight, Package, Eye, Handshake, ShoppingCart, MessageSquare, ScrollText, Trophy, Coins, Dagger, ChevronsUpDown, Snowflake, Clock
} from 'lucide-react';
import Link from 'next/link';

import { AttributeManager } from '@/components/class-builder';
import { SimulationArmory } from '@/components/simulation-armory';
import { SkillAcademy } from '@/components/skill-academy';
import { SkillArmory } from '@/components/skill-armory';
import { BattleArena } from './battle-arena';
import { ShopHub } from './shop-hub';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BattleRewardsDialog } from './battle-rewards-dialog';


import { SOULS } from '@/lib/data/test/personajes/souls';

import { recalculateStats } from '@/lib/stats';
import { attributeIcons } from '@/lib/icons';
import { CLASS_RELEVANT_STATS } from '@/lib/data/classes';


import { MONSTER_MANNEQUIN, INFERNAL_DRAGON_DUMMY, GOBLIN_DUMMY, INVISIBLE_DUMMY_MONSTER } from '@/lib/data/monsters/test';


import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { ALL_SKILLS_MAP, ALL_SKILLS_TEST, ALL_SKILL_CHOICES } from '@/lib/data/test/skills';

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
import { calculateSkillDamage, calculateDotHocPower } from '@/lib/combat';


const SkillCardComponent = ({
    skill,
    personaje,
    choiceLevel,
    onLearn,
    onUpgrade,
    onDowngrade,
    onForget,
    onMasteryUpgrade,
    onMasteryDowngrade,
    totalAttributes,
}: {
    skill: Habilidad;
    personaje: Personaje;
    choiceLevel: number | string;
    onLearn: (skill: Habilidad, level: number | string) => void;
    onUpgrade: (skillId: string, amount: number) => void;
    onDowngrade: (skillId: string) => void;
    onForget: (skillId: string, level: number | string) => void;
    onMasteryUpgrade: (skillId: string) => void;
    onMasteryDowngrade: (skillId: string) => void;
    totalAttributes: any;
}) => {
    const learned = personaje.habilidadesAprendidas.find(h => h.habilidadId === skill.id);
    const maestriaLevel = learned ? learned.nivelMaestria : 0;
    const maxMasteryLevel = skill.maestria.efectosPorNivel.valor?.length || 1;
    const isUltimate = skill.tipo === 'Ultimate';
    const isPassive = skill.tipo === 'Pasiva';

    const dotHocPowers = useMemo(() => {
        return calculateDotHocPower(personaje, skill);
    }, [personaje, skill]);

    const power = useMemo(() => {
        if (skill.tipo === 'Pasiva') return null;
        return calculateSkillDamage(personaje, skill, learned, totalAttributes);
    }, [personaje, skill, learned, totalAttributes]);
    
    const passiveEffect = useMemo(() => {
        if (skill.tipo !== 'Pasiva') return null;
        
        if (skill.id === 'skill-mage-fire-passive-1') {
            return {
                label: 'Daño por Quemadura',
                value: personaje.statsDerivadas.dañoQuemaduraPorTurno
            };
        }

        const masterIndex = maestriaLevel > 0 ? maestriaLevel - 1 : 0;
        let effectValue: string | number | undefined;

        if (maestriaLevel === 0) {
             effectValue = skill.maestria.efectosPorNivel.valor?.[0];
        } else {
             effectValue = skill.maestria.efectosPorNivel.valor?.[masterIndex];
        }

        if (effectValue === undefined) return null;
        
        let label = "Efecto";
        if (skill.escalaCon && skill.escalaCon.length > 0) {
            const attr = skill.escalaCon[0].atributo;
            label = `Bono ${attr.charAt(0).toUpperCase() + attr.slice(1)}`;
        }
        
        return { label, value: `${typeof effectValue === 'number' && effectValue > 0 && !String(effectValue).includes('%') ? '+' : ''}${effectValue}` };
    }, [skill, maestriaLevel, personaje.statsDerivadas]);
    
    const learnCost = useMemo(() => {
        if (personaje.clase === 'Novato') return 0;
        
        const classChoices = ALL_SKILL_CHOICES[personaje.clase as keyof typeof ALL_SKILL_CHOICES] || {};
        const tierSkills = classChoices[choiceLevel as number] || [];
        const hasLearnedFromTier = tierSkills.some(s => personaje.habilidadesAprendidas.some(h => h.habilidadId === s.id));
        
        if (!hasLearnedFromTier) return 0;

        return isPassive ? 1 : 0;
    }, [personaje.clase, personaje.habilidadesAprendidas, choiceLevel, isPassive]);
    
    const nextUpgradeCost = useMemo(() => {
        if (!learned || maestriaLevel >= maxMasteryLevel) return null;
        const cost = skill.maestria.costeMejora[maestriaLevel - 1];
        return cost;
    }, [learned, maestriaLevel, maxMasteryLevel, skill.maestria.costeMejora]);

    const displayCost = useMemo(() => {
        const levelIndex = maestriaLevel > 0 ? maestriaLevel - 1 : 0;
        let manaCost = skill.maestria.efectosPorNivel.costeMana?.[levelIndex] || skill.costeMana;
        let energyCost = skill.maestria.efectosPorNivel.costeEnergia?.[levelIndex] || skill.costeEnergia;

        if (manaCost) return `${manaCost} Maná`;
        if (energyCost) return `${energyCost} Energía`;
        if (skill.reutilizacionEnTurnos) return `${skill.reutilizacionEnTurnos} Turnos`;
        return 'N/A';
    }, [skill, maestriaLevel]);

    const debuffDisplayValue = useMemo(() => {
        const debuffEffect = skill.efectosSecundarios?.find(e => e.tipo === 'Debuff');
        if (!debuffEffect) return null;

        const baseProbRaw = skill.maestria.efectosPorNivel.valorEfectoSecundario?.[maestriaLevel > 0 ? maestriaLevel - 1 : 0] ?? debuffEffect.probabilidad * 100 + '%';
        const baseProb = parseFloat(String(baseProbRaw).replace('%', ''));
        
        let bonusProb = 0;
        if(debuffEffect.efectoId === 'aturdimiento') {
            bonusProb = personaje.statsDerivadas.probAturdimientoBono || 0;
        }

        const totalProb = baseProb + bonusProb;
        
        const nameMapping: Record<string, string> = {
            aturdimiento: 'Aturdimiento',
            congelacionProfunda: 'Congelación Profunda',
        };
        
        return {
            id: debuffEffect.efectoId,
            name: nameMapping[debuffEffect.efectoId] || 'Debuff',
            label: debuffEffect.efectoId === 'aturdimiento' ? 'Prob. Aturdimiento' : 'Efecto',
            value: totalProb.toFixed(0) + '%',
            duration: debuffEffect.duracion,
            extra: debuffEffect.valorFijo,
        };
    }, [skill, maestriaLevel, personaje.statsDerivadas.probAturdimientoBono]);
    
    const renderPowerDisplay = () => {
        const powerDisplay = power !== null && (
            <div className="flex flex-col space-y-1 rounded-md bg-secondary/30 p-2">
                <span className="font-bold text-primary">Poder Actual</span>
                <span className="font-mono text-2xl font-bold text-white [text-shadow:0_0_8px_white]">
                    {power}
                </span>
            </div>
        );

        const passiveDisplay = passiveEffect && (
            <div className="flex flex-col space-y-1 rounded-md bg-secondary/30 p-2">
                <span className="font-bold text-primary">{passiveEffect.label}</span>
                <span className="font-mono text-2xl font-bold text-white [text-shadow:0_0_8px_white]">
                    {passiveEffect.value}
                </span>
            </div>
        );
        
        if (powerDisplay) return powerDisplay;
        if (passiveDisplay) return passiveDisplay;

        return null;
    };

    const isLocked = !learned && skill.evolucionDe && !personaje.habilidadesAprendidas.some(h => h.habilidadId === skill.evolucionDe);

    return (
        <Card className={`bg-background/40 flex flex-col h-full ${!learned ? 'border-dashed' : ''} ${isLocked ? 'opacity-50' : ''}`}>
            <CardHeader className="pb-2">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                    <div>
                        <CardTitle className="text-lg">{skill.nombre}</CardTitle>
                        <CardDescription className="text-xs">{isUltimate ? `Ultimate (${skill.tipo})` : skill.tipo}</CardDescription>
                    </div>
                    {learned && isPassive && (
                         <div className="flex flex-col items-start md:items-end gap-1">
                            <div className="flex items-center gap-2">
                                <Button size="icon" variant="outline" className="size-6" onClick={() => onDowngrade(skill.id)} disabled={maestriaLevel <= 1}><Minus className="size-4"/></Button>
                                <Badge variant="secondary">Nivel {maestriaLevel}/{maxMasteryLevel}</Badge>
                                <Button size="icon" variant="outline" className="size-6" onClick={() => onUpgrade(skill.id, 1)} disabled={maestriaLevel >= maxMasteryLevel}><Plus className="size-4"/></Button>
                            </div>
                             {nextUpgradeCost !== null && (
                                <span className="text-xs text-muted-foreground">(Próximo: {nextUpgradeCost} PJ)</span>
                            )}
                        </div>
                    )}
                    {learned && !isPassive && (
                        <div className="flex flex-col items-start md:items-end gap-1 w-full md:w-auto md:max-w-xs">
                           <div className="w-full flex items-center gap-2">
                             <div className="text-xs font-bold text-primary flex items-center gap-2">
                                <Button variant="destructive" size="icon" className="size-5" onClick={() => onMasteryDowngrade(skill.id)}><Minus className="size-3"/></Button>
                                Maestría
                                <Button variant="secondary" size="icon" className="size-5" onClick={() => onMasteryUpgrade(skill.id)}><Plus className="size-3"/></Button>
                             </div>
                             <Badge variant="secondary" className='ml-auto'>Nv. {learned.nivelMaestria}</Badge>
                           </div>
                           <Progress value={(learned.xpMaestria / learned.xpProximoNivelMaestria) * 100} className="h-2 w-full"/>
                           <span className="text-xs text-muted-foreground self-end">{learned.xpMaestria}/{learned.xpProximoNivelMaestria} XP</span>
                        </div>
                    )}
                </div>
            </CardHeader>
            <CardContent className="text-sm flex-grow space-y-3">
                <p className="text-muted-foreground">{skill.descripcion}</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                     {renderPowerDisplay()}
                     <div className="flex flex-col space-y-1 rounded-md bg-secondary/30 p-2">
                        <span className="font-bold text-primary">Coste / Cooldown</span>
                         <span className="font-mono text-lg">
                           {displayCost}
                        </span>
                    </div>
                </div>

                {(dotHocPowers && dotHocPowers.length > 0) || debuffDisplayValue ? (
                     <div className="space-y-2 pt-2">
                         <h4 className="font-bold text-primary text-xs">Efectos Potenciales</h4>
                         {dotHocPowers?.filter(e => e.type === 'DoT').map(dot => (
                            <div key={dot.id} className="flex justify-between items-center text-xs p-2 rounded-md bg-secondary/30">
                                <span className="font-semibold">{dot.name} (DoT)</span>
                                <span className="font-mono font-bold text-red-400">{dot.power} / turno</span>
                            </div>
                         ))}
                          {dotHocPowers?.filter(e => e.type === 'HoT').map(hot => (
                            <div key={hot.id} className="flex justify-between items-center text-xs p-2 rounded-md bg-secondary/30">
                                <span className="font-semibold">{hot.name} (HoT)</span>
                                <span className="font-mono font-bold text-green-400">{hot.power} / turno</span>
                            </div>
                         ))}
                         {debuffDisplayValue && (
                             <div className="flex flex-col gap-2 p-2 rounded-md bg-secondary/30 text-xs">
                                <div className="flex justify-between items-center">
                                    <span className="font-semibold">{debuffDisplayValue.name}</span>
                                    <span className="font-mono font-bold">{debuffDisplayValue.value} {debuffDisplayValue.extra && `(${debuffDisplayValue.extra})`}</span>
                                </div>
                                <div className="flex justify-between items-center text-muted-foreground">
                                    <span className="font-semibold flex items-center gap-1"><Clock className="size-3"/> Duración</span>
                                    <span className="font-mono font-bold">{debuffDisplayValue.duration} turnos</span>
                                </div>
                             </div>
                         )}
                    </div>
                ): null}

                 <div>
                    <div className="flex items-center gap-2">
                         <span className="font-bold text-primary text-xs">Atributos y Efectos</span>
                          <Dialog>
                            <DialogTrigger asChild>
                                <button><HelpCircle className="size-4 text-muted-foreground cursor-pointer" /></button>
                            </DialogTrigger>
                            <DialogContent className="max-w-md">
                                <DialogHeader>
                                    <DialogTitle>Detalles de: {skill.nombre}</DialogTitle>
                                </DialogHeader>
                                <ScrollArea className="max-h-[60vh] pr-4">
                                    <div className="space-y-2 text-sm">
                                        {skill.escalaCon && skill.escalaCon.length > 0 && (
                                            <p>Escala con: {skill.escalaCon.map(s => `${s.atributo} (x${s.modificador})`).join(', ')}.</p>
                                        )}
                                        {skill.efectosSecundarios && skill.efectosSecundarios.map((efecto, index) => {
                                            const powerInfo = efecto.tipo === 'DoT' || efecto.tipo === 'HoT' ? dotHocPowers?.find(d => d.id === efecto.efectoId) : null;
                                            const debuffInfo = efecto.tipo === 'Debuff' ? debuffDisplayValue : null;
                                            return (
                                                <p key={index} className="mt-1">
                                                    Tiene un {efecto.probabilidad * 100}% de probabilidad de aplicar 
                                                    {' '}<span className='font-bold text-primary'>{efecto.efectoId}</span>
                                                    {powerInfo ? `, infligiendo ${powerInfo.power} / turno` : ''}
                                                    {debuffInfo ? `, con una probabilidad total de ${debuffInfo.value}` : ''}
                                                    {' '}durante {efecto.duracion} turnos.
                                                </p>
                                            )
                                        })}
                                         {(!skill.escalaCon || skill.escalaCon.length === 0) && (!skill.efectosSecundarios || skill.efectosSecundarios.length === 0) && (
                                            <p>Esta habilidad no tiene escalados ni efectos secundarios directos.</p>
                                        )}
                                    </div>
                                </ScrollArea>
                            </DialogContent>
                          </Dialog>
                    </div>
                    <div className="flex gap-2 mt-1">
                        {skill.escalaCon?.map((escala, index) => (
                             <div key={index} className="p-2 rounded-md bg-secondary/30 cursor-help">
                                {attributeIcons[escala.atributo as keyof typeof attributeIcons]}
                            </div>
                        ))}
                         {skill.tipo === 'Pasiva' && !skill.escalaCon && (
                             <div className="p-2 rounded-md bg-secondary/30">
                                <Zap className="inline-block size-4" />
                            </div>
                        )}
                        {skill.efectosSecundarios?.map(efecto => {
                            if (efecto.efectoId === 'quemadura') return <div key={efecto.efectoId} className="p-2 rounded-md bg-secondary/30 cursor-help text-orange-400"><Flame className="inline-block size-4" /></div>
                            if (efecto.efectoId === 'congelacionProfunda') return <div key={efecto.efectoId} className="p-2 rounded-md bg-secondary/30 cursor-help text-cyan-400"><Snowflake className="inline-block size-4" /></div>
                            if (efecto.efectoId === 'aturdimiento') return <div key={efecto.efectoId} className="p-2 rounded-md bg-secondary/30 cursor-help text-yellow-300"><Zap className="inline-block size-4" /></div>
                            if (efecto.efectoId === 'cuchillaViento') return <div key={efecto.efectoId} className="p-2 rounded-md bg-secondary/30 cursor-help text-blue-300"><Wind className="inline-block size-4" /></div>
                            if (efecto.efectoId === 'electrocucion') return <div key={efecto.efectoId} className="p-2 rounded-md bg-secondary/30 cursor-help text-yellow-300"><SparklesIcon className="inline-block size-4" /></div>
                            if (efecto.efectoId === 'corrupcionArcana') return <div key={efecto.efectoId} className="p-2 rounded-md bg-secondary/30 cursor-help text-purple-400"><ShieldAlert className="inline-block size-4" /></div>
                            return null;
                        })}
                    </div>
                </div>
            </CardContent>
            <CardFooter className="p-3">
                 {learned ? (
                    <Button variant="destructive" className="w-full" onClick={() => onForget(skill.id, choiceLevel)}>Olvidar Linaje</Button>
                ) : (
                    <Button className="w-full" onClick={() => onLearn(skill, choiceLevel)} disabled={isLocked}>
                       {isLocked ? <><Lock className="mr-2"/> Bloqueado</> : `Aprender ${learnCost > 0 ? `(Coste: ${learnCost} PJ)` : ''}`}
                    </Button>
                )}
            </CardFooter>
        </Card>
    );
};

// ... (El resto del archivo no cambia)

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
}


const SkillGlossarySearch = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [open, setOpen] = useState(false);
    const isMobile = useIsMobile();

    const filteredSkills = React.useMemo(() => {
        if (!searchTerm) return [];
        return ALL_SKILLS_TEST.filter(skill =>
            skill.nombre.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);
    
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                 <Button variant="outline" size="icon" title="Buscar Habilidad en el Grimorio">
                    <Search />
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl h-[80vh] flex flex-col">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-2xl">
                        <BookOpen />
                        El Ojo del Sabio: Grimorio Universal
                    </DialogTitle>
                </DialogHeader>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        placeholder="Buscar habilidad por nombre..."
                        className="pl-10"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex-grow min-h-0">
                    <ScrollArea className="h-full pr-4">
                        {searchTerm && filteredSkills.length > 0 ? (
                            <div className="space-y-2">
                                {filteredSkills.map(skill => {
                                    const buttonContent = (
                                        <div className='w-full'>
                                            <p className="font-semibold">{skill.nombre}</p>
                                            <p className="text-xs text-muted-foreground">{skill.tipo} - Nivel {skill.nivelRequerido}</p>
                                        </div>
                                    );

                                    if (isMobile) {
                                        return (
                                            <Dialog key={skill.id}>
                                                <DialogTrigger asChild>
                                                    <Button variant="ghost" className="w-full justify-start text-left h-auto">
                                                        {buttonContent}
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent>
                                                    <SkillDetailsContent skill={skill} />
                                                </DialogContent>
                                            </Dialog>
                                        )
                                    }

                                    return (
                                        <Popover key={skill.id}>
                                            <PopoverTrigger asChild>
                                                <Button variant="ghost" className="w-full justify-start text-left h-auto">
                                                    {buttonContent}
                                                </Button>
                                            </PopoverTrigger>
                                            <PopoverContent side="bottom" align="start" className="w-[--radix-popover-trigger-width]">
                                                <SkillDetailsContent skill={skill} />
                                            </PopoverContent>
                                        </Popover>
                                    )
                                })}
                            </div>
                        ) : (
                             <div className="text-center text-muted-foreground pt-16">
                                <p>Escribe en el buscador para encontrar una habilidad.</p>
                            </div>
                        )}
                    </ScrollArea>
                </div>
            </DialogContent>
        </Dialog>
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

const DerivedStatsViewer = ({ personaje, bonuses, totalAttributes, noviceLevelBonuses }: { personaje: Personaje, bonuses: EquipmentBonuses, totalAttributes: any, noviceLevelBonuses: EquipmentBonuses }) => {
    
    const relevantStats = CLASS_RELEVANT_STATS[personaje.clase] || { dots: [], hots: [], resistances: [] };

    const statItems = [
        { label: 'HP Máximo', value: personaje.statsDerivadas.hpMax, tooltip: 'Puntos de Vida totales. Escala con Vitalidad.', icon: <Heart className="size-4 text-red-400"/>},
        { label: 'Maná Máximo', value: personaje.statsDerivadas.manaMax, tooltip: 'Reserva de energía para hechizos. Escala con Inteligencia.', icon: <SparklesIcon className="size-4 text-blue-400"/>},
        { label: 'Ataque Físico', value: `${personaje.statsDerivadas.ataqueFisicoMin}-${personaje.statsDerivadas.ataqueFisicoMax}`, tooltip: 'Daño base de ataques y habilidades físicas. Escala con Fuerza.', icon: attributeIcons.fuerza },
        { label: 'Ataque Mágico', value: `${personaje.statsDerivadas.ataqueMagicoMin}-${personaje.statsDerivadas.ataqueMagicoMax}`, tooltip: 'Daño base de hechizos. Escala con Inteligencia.', icon: attributeIcons.inteligencia },
        { label: 'Defensa Física', value: personaje.statsDerivadas.defensaFisica, tooltip: 'Reduce el daño físico recibido. Escala con Constitución.', icon: attributeIcons.constitucion },
        { label: 'Defensa Mágica', value: personaje.statsDerivadas.defensaMagica, tooltip: 'Reduce el daño mágico recibido. Escala con Inteligencia.', icon: attributeIcons.inteligencia },
        { label: 'Precisión', value: `${personaje.statsDerivadas.precision}%`, tooltip: 'Probabilidad de acertar tus ataques. Escala con Destreza.', icon: attributeIcons.destreza },
        { label: 'Evasión', value: `${personaje.statsDerivadas.evasion}%`, tooltip: 'Probabilidad de esquivar ataques enemigos. Escala con Agilidad.', icon: attributeIcons.agilidad },
        { label: 'Prob. Crítico', value: `${personaje.statsDerivadas.probCritico}%`, tooltip: 'Probabilidad de asestar un golpe crítico. Escala con Destreza y Suerte.', icon: <><Crosshair className="inline-block size-3" /><SparklesIcon className="inline-block size-3" /></> },
        { label: 'Daño Crítico', value: `${personaje.statsDerivadas.dañoCritico}%`, tooltip: 'Multiplicador de daño en un golpe crítico. Escala con Destreza.', icon: attributeIcons.destreza },
        { label: 'Prob. Aturdimiento (Bono)', value: `+${personaje.statsDerivadas.probAturdimientoBono || 0}%`, tooltip: 'Bono de pasivas a la probabilidad de aturdir.', icon: <Zap className="size-4 text-yellow-300" /> },

    ];
    
    const dotHotDefinitions = [
        { key: 'dañoQuemaduraPorTurno', label: 'Quemadura', tooltip: 'Daño de Fuego infligido por turno.', icon: <Flame className="size-4 text-orange-400" /> },
        { key: 'dañoCuchillaVientoPorTurno', label: 'Cuchilla Viento', tooltip: 'Daño de Viento que ignora parte de la armadura, por turno.', icon: <Wind className="size-4 text-blue-300" /> },
        { key: 'dañoVenenoPorTurno', label: 'Veneno', tooltip: 'Daño de Naturaleza infligido por turno.', icon: <TestTube2 className="size-4 text-green-400" /> },
        { key: 'dañoSangradoPorTurno', label: 'Sangrado', tooltip: 'Daño Físico que ignora parte de la armadura, infligido por turno.', icon: <Droplets className="size-4 text-red-500" /> },
        { key: 'dañoCorrupcionArcanaPorTurno', label: 'Corrupción Arcana', tooltip: 'Daño Mágico que aumenta el coste de maná del objetivo, por turno.', icon: <ShieldAlert className="size-4 text-purple-400" /> },
        { key: 'dañoMaldicionNecroticaPorTurno', label: 'Maldición Necrótica', tooltip: 'Daño de Oscuridad que reduce la curación recibida, por turno.', icon: <Bone className="size-4 text-gray-400" /> },
        { key: 'dañoCongelacionProfundaPorTurno', label: 'Congelación', tooltip: 'Daño de Hielo que reduce la agilidad del objetivo, por turno.', icon: <Waves className="size-4 text-blue-300" /> },
        { key: 'dañoElectrocuciónPorTurno', label: 'Electrocución', tooltip: 'Daño de Rayo por turno, puede saltar a otros enemigos.', icon: <Zap className="size-4 text-yellow-300" /> },
        { key: 'dañoDescomposicionAcidaPorTurno', label: 'Ácido', tooltip: 'Daño que reduce la defensa física del objetivo, por turno.', icon: <TestTube2 className="size-4 text-lime-500" /> },
        { key: 'dañoPlagaDeLangostasPorTurno', label: 'Plaga', tooltip: 'Daño de Oscuridad a todos los enemigos, por turno.', icon: <Leaf className="size-4 text-amber-800" /> },
        { key: 'drenadoTormentoPsiquicoPorTurno', label: 'Drenaje Psíquico', tooltip: 'Drena Maná o Energía del objetivo, por turno.', icon: <BrainCircuit className="size-4 text-pink-400" /> },
        { key: 'dañoFamiliarArcanoPorTurno', label: 'Mordisco Arcano', tooltip: 'Daño arcano infligido por tu familiar.', icon: <Zap className="size-4 text-fuchsia-400" /> },
        { key: 'curacionRegeneracionNovatoPorTurno', label: 'Regeneración del Novato', tooltip: 'Curación por tiempo exclusiva del Novato que escala con su HP máximo.', icon: <Heart className="size-4 text-green-400" /> },
        { key: 'restauracionManaPorTurno', label: 'Rest. Maná', tooltip: 'Restaura Maná por turno.', icon: <SparklesIcon className="size-4 text-blue-500" /> },
        { key: 'restauracionEnergiaPorTurno', label: 'Rest. Energía', tooltip: 'Restaura Energía por turno.', icon: <Hammer className="size-4 text-yellow-500" /> },
        { key: 'escudoDeLuzPorTurno', label: 'Escudo de Luz', tooltip: 'Otorga un escudo que absorbe daño y se regenera por turno.', icon: <Shield className="size-4 text-yellow-200" /> },
    ];
    
    const relevantDotHotItems = dotHotDefinitions.filter(item => 
        relevantStats.dots.includes(item.key as keyof Personaje['statsDerivadas']) ||
        relevantStats.hots.includes(item.key as keyof Personaje['statsDerivadas'])
    );

    const isMagicClass = ['Mago', 'Sacerdote'].includes(personaje.clase);
    const isPhysicalClass = ['Guerrero', 'Guardabosques', 'Asesino'].includes(personaje.clase);
    
    const hpPercentage = (personaje.statsDerivadas.hpActual / personaje.statsDerivadas.hpMax) * 100;
    const manaPercentage = (personaje.statsDerivadas.manaMax > 0) ? (personaje.statsDerivadas.manaActual / personaje.statsDerivadas.manaMax) * 100 : 0;
    const energyPercentage = (personaje.statsDerivadas.energiaMax > 0) ? (personaje.statsDerivadas.energiaActual / personaje.statsDerivadas.energiaMax) * 100 : 0;
    const shieldPercentage = (personaje.statsDerivadas.hpMax > 0 && personaje.statsDerivadas.escudo > 0) 
        ? (personaje.statsDerivadas.escudo / personaje.statsDerivadas.hpMax) * 100 
        : 0;

    return (
        <Card className='bg-secondary/30 h-full flex flex-col'>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><BarChart3 />Espejo del Alma</CardTitle>
                <CardDescription>El poder real de tu Maniquí, calculado con equipo y pasivas.</CardDescription>
                <div className="space-y-2 pt-2">
                     <TooltipProvider>
                        <div className="grid gap-2">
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
                     </TooltipProvider>
                </div>
            </CardHeader>
            <CardContent className='flex-grow min-h-0'>
                <ScrollArea className="h-full pr-2">
                    <TooltipProvider>
                        <div className="space-y-4">
                            <div>
                                <h4 className='font-bold text-lg mb-2 text-primary'>Atributos Totales</h4>
                                {Object.keys(personaje.atributos).map((key) => {
                                    const attrKey = key as keyof Personaje['atributos'];
                                    const baseValue = personaje.atributos[attrKey] || 0;
                                    const bonusValue = bonuses[attrKey] || 0;
                                    const noviceBonus = noviceLevelBonuses[attrKey] || 0;
                                    const totalValue = totalAttributes[attrKey] || 0;
                                    const totalBonus = bonusValue + noviceBonus;

                                    return (
                                        <div key={key} className="flex justify-between items-center text-sm p-2 rounded-md bg-background/30 mb-1">
                                            <span className="font-semibold capitalize flex items-center gap-2">
                                                {attributeIcons[attrKey]} {key}
                                            </span>
                                            <Tooltip>
                                                <TooltipTrigger asChild>
                                                    <span className="font-mono font-bold flex items-center gap-1 cursor-help">
                                                        {baseValue}
                                                        <span className="text-green-400">(+{totalBonus})</span>
                                                        = <span className="text-xl text-primary">{totalValue}</span>
                                                    </span>
                                                </TooltipTrigger>
                                                <TooltipContent>
                                                    <div className='space-y-1 text-xs'>
                                                        <p>Base: {baseValue}</p>
                                                        <p>Equipo y Pasivas: <span className='font-bold'>{bonusValue}</span></p>
                                                        {personaje.clase === 'Novato' && <p>Bono de Nivel: <span className='font-bold'>{noviceBonus}</span></p>}
                                                        <Separator/>
                                                        <p>Total Bono: <span className='font-bold'>{totalBonus}</span></p>
                                                    </div>
                                                </TooltipContent>
                                            </Tooltip>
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
                             {relevantDotHotItems.length > 0 && (
                                <div>
                                    <h4 className='font-bold text-lg mb-2 text-primary'>Efectos Relevantes (Potencial)</h4>
                                    {relevantDotHotItems.map(item => (
                                        <div key={item.key} className="flex justify-between items-center text-sm p-2 rounded-md bg-background/30 mb-1">
                                            <Tooltip>
                                                <TooltipTrigger asChild>
                                                    <span className="font-semibold flex items-center gap-2 cursor-help">
                                                        {item.icon} {item.label} <HelpCircle className="size-3 text-muted-foreground" />
                                                    </span>
                                                </TooltipTrigger>
                                                <TooltipContent><p>{item.tooltip}</p></TooltipContent>
                                            </Tooltip>
                                            <span className="font-mono font-bold">
                                                {personaje.statsDerivadas[item.key as keyof Personaje['statsDerivadas']] || 0} / turno
                                            </span>
                                        </div>
                                    ))}
                                </div>
                             )}
                            {relevantStats.resistances.length > 0 && (
                                <div>
                                    <h4 className='font-bold text-lg mb-2 text-primary'>Resistencias Relevantes</h4>
                                    {relevantStats.resistances.map((resKey: keyof Personaje['statsDerivadas']) => (
                                        <div key={resKey} className="flex justify-between items-center text-sm p-2 rounded-md bg-background/30 mb-1">
                                            <span className="font-semibold capitalize flex items-center gap-2">
                                                {(resKey.replace('resistencia', 'Res. '))}
                                            </span>
                                            <span className="font-mono font-bold">{personaje.statsDerivadas[resKey] || 0}%</span>
                                        </div>
                                    ))}
                                </div>
                            )}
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
                            {dotPowers?.map(dot => (
                                 <div key={dot.id} className="flex justify-between items-center text-xs mt-1">
                                    <span>{dot.name} ({dot.type}):</span>
                                    <span className={`font-bold ${dot.type === 'DoT' ? 'text-red-400' : 'text-green-400'}`}>{dot.power} / turno</span>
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
                        <TabsTrigger value="buffs"><ShieldAlert /><span className="hidden sm:inline ml-2">Buffs</span></TabsTrigger>
                        <TabsTrigger value="debuffs"><Bone /><span className="hidden sm:inline ml-2">Debuffs</span></TabsTrigger>
                        <TabsTrigger value="support"><Heart /><span className="hidden sm:inline ml-2">Soporte</span></TabsTrigger>
                    </TabsList>
                    <TabsContent value="damage" className="mt-4">{renderSkillList(skillGroups.damage)}</TabsContent>
                    <TabsContent value="buffs" className="mt-4">{renderSkillList(skillGroups.buff)}</TabsContent>
                    <TabsContent value="debuffs" className="mt-4">{renderSkillList(skillGroups.debuff)}</TabsContent>
                    <TabsContent value="support" className="mt-4">{renderSkillList(skillGroups.support)}</TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
};

const PassiveSkillsTestBench = ({ personaje }: { personaje: Personaje }) => {
    const relevantPassiveSkills = useMemo(() => {
        if (!personaje) return [];
        return personaje.habilidadesPasivasEquipadas
            .map(learned => ({ learned, skillDef: ALL_SKILLS_MAP[learned.habilidadId] }))
            .filter(({ skillDef }) => skillDef && skillDef.tipo === 'Pasiva');
    }, [personaje.habilidadesPasivasEquipadas]);

    return (
        <Card className="bg-black/30">
            <CardContent className="p-4">
                {relevantPassiveSkills.length > 0 ? (
                    <ScrollArea className="h-72">
                        <div className="space-y-4 pr-4">
                            {relevantPassiveSkills.map(({ learned, skillDef }) => {
                                let displayValue: string | number | null = null;
                                let displayLabel: string = 'Efecto';

                                if (skillDef.id === 'skill-mage-fire-passive-1') {
                                    displayLabel = 'Daño por Quemadura';
                                    displayValue = `${personaje.statsDerivadas.dañoQuemaduraPorTurno} / turno`;
                                } else if (skillDef.id === 'skill-mage-ice-passive-1' || skillDef.id === 'skill-mage-arcane-ultimate-passive-1') { // AMBAS versiones de Conocimiento Arcano
                                    displayLabel = 'Bono Daño Mágico';
                                    displayValue = `+${personaje.statsDerivadas.bonoDañoMagicoPorcentual}%`;
                                } else {
                                    const masterIndex = learned.nivelMaestria - 1;
                                    const effect = skillDef.maestria.efectosPorNivel.valor?.[masterIndex];
                                    if(effect !== undefined) {
                                        displayValue = (typeof effect === 'number' && effect > 0 && !String(effect).includes('%') ? '+' : '') + String(effect);
                                        if (skillDef.escalaCon && skillDef.escalaCon.length > 0) {
                                            const attr = skillDef.escalaCon[0].atributo;
                                            displayLabel = `Bono ${attr.charAt(0).toUpperCase() + attr.slice(1)}`;
                                        }
                                    }
                                }

                                return (
                                    <div key={skillDef.id} className="p-3 rounded-lg border border-primary/50 bg-primary/10">
                                        <h4 className="font-bold text-primary">{skillDef.nombre}</h4>
                                        <p className="text-xs text-muted-foreground">{skillDef.descripcion}</p>
                                        <Separator className="my-2 bg-primary/20" />
                                        <div className="flex justify-between items-center text-sm">
                                            <span className='font-semibold'>{displayLabel}:</span>
                                            <span className="font-bold text-lg text-glow-primary">{displayValue}</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </ScrollArea>
                ) : (
                    <div className="text-center text-muted-foreground p-8">
                        <p>No tienes habilidades pasivas aprendidas para la clase <span className='font-bold text-primary'>{personaje.clase}</span>.</p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};


type TrainingDashboardProps = {
    view?: 'builder' | 'arena' | 'world-simulation' | 'shop-test' | 'equipment' | 'inventory' | 'travel' | 'crafting-test';
    activeZone?: any;
}

export function TrainingDashboard({ view: initialView = 'builder', activeZone }: TrainingDashboardProps) {
    const [view, setView] = useState(initialView);
    const [isTestDialogOpen, setIsTestDialogOpen] = useState(false);
    const [testRewards, setTestRewards] = useState<any>(null);
    
    const {
        personaje: personajeConStats,
        isLoading,
        equipmentBonuses,
        noviceLevelBonuses,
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
                            <div className="flex items-center gap-2 flex-wrap">
                                 <div className="flex items-center gap-2">
                                    <Label htmlFor="char-level">Nivel:</Label>
                                    <Input id="char-level" type="number" value={charLevelInput} onChange={e => setCharLevelInput(e.target.value)} className="w-20 h-8" />
                                </div>
                                <div className="flex items-center gap-2">
                                    <Label htmlFor="job-level">Job:</Label>
                                    <Input id="job-level" type="number" value={jobLevelInput} onChange={e => setJobLevelInput(e.target.value)} className="w-20 h-8" />
                                </div>
                                <Button size="sm" onClick={handleLevelChange}><ChevronsUpDown className="mr-2"/> Ajustar Niveles</Button>

                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" size="sm">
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
                        </div>
                        
                        <Accordion type="multiple" defaultValue={[]} className="w-full space-y-4">
                             <AccordionItem value="dialogue-test" className="bg-black/20 border-yellow-400/50 rounded-lg px-4">
                                <AccordionTrigger className="text-xl font-semibold text-yellow-400 hover:no-underline">Santuario de Diálogos de Prueba</AccordionTrigger>
                                <AccordionContent>
                                    <div className="pt-4 flex flex-col items-center gap-4">
                                        <p className="text-center text-muted-foreground">Prueba la ventana de diálogo con datos estáticos predefinidos.</p>
                                        <Button onClick={handleTestRewards}>Probar Victoria</Button>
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
                                            <DerivedStatsViewer personaje={personajeConStats} bonuses={equipmentBonuses} totalAttributes={totalAttributes} noviceLevelBonuses={noviceLevelBonuses} />
                                        </TabsContent>
                                    </Tabs>
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="shop-sanctuary" className="bg-black/20 border-green-400/50 rounded-lg px-4">
                                <AccordionTrigger className="text-xl font-semibold text-green-400">Santuario de la Mercader</AccordionTrigger>
                                <AccordionContent className="pt-4">
                                    <ShopHub personaje={personajeConStats} handleBuyItem={handleBuyItem} handleSellItem={handleSellItem} isTestMode={true} />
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
                                <AccordionTrigger className="text-xl font-semibold text-green-400">Santuario de Pruebas: Habilidades Pasivas</AccordionTrigger>
                                <AccordionContent className="pt-4">
                                    <PassiveSkillsTestBench personaje={personajeConStats} />
                                </AccordionContent>
                            </AccordionItem>
                            
                            <AccordionItem value="skill-academy" className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg px-4">
                                <AccordionTrigger className="text-xl font-semibold flex items-center gap-4">
                                    <span>Academia de Habilidades (Aprender/Mejorar)</span>
                                    {personajeConStats.clase !== 'Novato' && (
                                        <Badge variant="default" className="text-base">PJ: {personajeConStats.job.puntosJob}</Badge>
                                    )}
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
