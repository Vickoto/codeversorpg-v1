/**
 * @fileOverview El Crisol de Pruebas (v105.0 - La Cámara del Ascenso Integrada).
 * Se ha purgado el componente `BattleRewardsDialog` y su lógica ahora reside
 * directamente aquí para erradicar los errores de dependencias circulares.
 */
'use client';

import React, { useState, useEffect } from 'react';
import type { Personaje, EquipmentItem, LayoutState, Enemy, BattleLogEntry, InventoryItem, DamageType, Habilidad, HabilidadAprendida, EquipmentBonuses, BattleResult } from '@/lib/types';
import { useNotification } from '@/hooks/useNotification';
import { useCharacterLogic } from '@/hooks/useCharacterLogic';
import { useInventoryLogic } from '@/hooks/useInventoryLogic';
import { useSkillLogic } from '@/hooks/useSkillLogic';
import { useBattleLogic } from '@/hooks/useBattleLogic';
import { motion } from 'framer-motion';

import { Button } from '@/components/ui/button';
import { ArrowLeft, Swords, Target, Settings, BookOpen, Hammer, Search, BarChart3, Bone, BrainCircuit, Droplets, Flame, Heart, HeartPulse, HelpCircle, Leaf, Shield, ShieldAlert, Sparkles, TestTube2, Waves, Wind, Zap, Crosshair, Award, Star, Coins, TreasureChest } from 'lucide-react';
import Link from 'next/link';

import { AttributeManager } from '@/components/class-builder';
import { SimulationArmory } from '@/components/simulation-armory';
import { SkillAcademy } from '@/components/skill-academy';
import { SkillArmory } from '@/components/skill-armory';
import { BattleArena } from '@/components/battle-arena';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';


import { SOULS } from '@/lib/data/test/personajes/souls';

import { recalculateStats } from '@/lib/stats';
import { attributeIcons } from '@/lib/icons';
import { CLASS_RELEVANT_STATS } from '@/lib/data/classes';


import { MONSTER_MANNEQUIN, INFERNAL_DRAGON_DUMMY, GOBLIN_DUMMY, INVISIBLE_DUMMY_MONSTER } from '@/lib/data/monsters/test';


import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { ALL_SKILLS_MAP, ALL_SKILLS_TEST } from '@/lib/data/test/skills';

import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Input } from './ui/input';
import { SavedBuildsViewer } from './class-builder';
import { Tooltip, TooltipProvider, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { useIsMobile } from '@/hooks/use-mobile';


// --- INICIO DEL COMPONENTE BattleRewardsDialog INTEGRADO ---

const StatBar = ({ label, icon, oldValue, newValue, maxValue, colorClass }: { label: string, icon: React.ReactNode, oldValue: number, newValue: number, maxValue: number, colorClass: string }) => {
    const [progress, setProgress] = useState((oldValue / maxValue) * 100);

    useEffect(() => {
        const timeout = setTimeout(() => setProgress((newValue / maxValue) * 100), 100);
        return () => clearTimeout(timeout);
    }, [newValue, maxValue]);

    return (
        <div className="space-y-1">
            <div className="flex justify-between items-center text-sm">
                <span className='flex items-center gap-2'>{icon} {label}</span>
                <span className="font-mono">{Math.floor(newValue)} / {maxValue}</span>
            </div>
            <div className="relative">
                <Progress value={(oldValue / maxValue) * 100} className={`h-3 ${colorClass.replace('bg-', 'bg-opacity-30')}`} />
                <motion.div
                    className={`absolute top-0 left-0 h-3 rounded-full ${colorClass}`}
                    initial={{ width: `${(oldValue / maxValue) * 100}%` }}
                    animate={{ width: `${(newValue / maxValue) * 100}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                />
            </div>
        </div>
    )
}

const IntegratedBattleRewardsDialog = ({ isOpen, onClose, result }: { isOpen: boolean, onClose: () => void, result: BattleResult | null }) => {
    if (!isOpen || !result) {
        return null;
    }

    const { rewards, masteryUpdates, oldState, newState } = result;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle className="text-3xl text-center text-glow-primary">¡Victoria!</DialogTitle>
                    <DialogDescription className="text-center">Has superado el desafío. Aquí están tus recompensas.</DialogDescription>
                </DialogHeader>
                <div className="py-4">
                    <ScrollArea className="max-h-[60vh] pr-4">
                        <div className="space-y-4">
                            <div className="p-4 rounded-lg bg-secondary/30 space-y-3">
                                <h3 className="font-bold text-lg mb-2 text-primary">Progreso del Aventurero</h3>
                                
                                <StatBar 
                                    label="Experiencia"
                                    icon={<Award/>}
                                    oldValue={oldState.xp}
                                    newValue={newState.xp}
                                    maxValue={oldState.xpSiguienteNivel}
                                    colorClass="bg-yellow-400"
                                />

                                <StatBar 
                                    label="Exp. de Job"
                                    icon={<Star/>}
                                    oldValue={oldState.job.xpJob}
                                    newValue={newState.job.xpJob}
                                    maxValue={oldState.job.xpSiguienteNivelJob}
                                    colorClass="bg-purple-500"
                                />

                                <div className="flex justify-between items-center text-sm pt-2">
                                    <span className='flex items-center gap-2'><Coins/> Códex Obtenido</span>
                                    <span className="font-mono font-bold text-lg text-yellow-400">+{rewards.codexGained}</span>
                                </div>

                                {oldState.nivel < newState.nivel && <p className="text-center font-bold text-green-400 animate-pulse">¡Subiste de Nivel! Ahora eres Nivel {newState.nivel}</p>}
                                {oldState.job.nivelJob < newState.job.nivelJob && <p className="text-center font-bold text-purple-400 animate-pulse">¡Subiste de Nivel de Job! Ahora eres Nivel {newState.job.nivelJob}</p>}
                            </div>

                            {masteryUpdates.length > 0 && (
                                <div className="p-4 rounded-lg bg-secondary/30">
                                    <h3 className="font-bold text-lg mb-2 text-primary">Maestría de Habilidad</h3>
                                    <div className="space-y-3">
                                        {masteryUpdates.map((update, index) => (
                                            <div key={index}>
                                                <div className='flex justify-between items-baseline'>
                                                    <span className='flex items-center gap-2 text-sm'><Sparkles /> {update.skillName}</span>
                                                    {update.evolution ? (
                                                        <span className="text-sm font-bold text-yellow-400">¡Evolucionó a {update.evolution}!</span>
                                                    ) : (
                                                        <span className="text-sm text-muted-foreground">Nivel {update.oldLevel} → {update.newLevel}</span>
                                                    )}
                                                </div>
                                                <StatBar
                                                     label=""
                                                     icon={<></>}
                                                     oldValue={update.oldXp}
                                                     newValue={update.newXp}
                                                     maxValue={update.xpToNextLevel}
                                                     colorClass="bg-blue-500"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {rewards.loot.length > 0 && (
                                <div className="p-4 rounded-lg bg-secondary/30">
                                    <h3 className="font-bold text-lg mb-2 text-primary">Botín Obtenido</h3>
                                    <div className="space-y-2 text-sm">
                                        {rewards.loot.map((item, index) => (
                                            <div key={index} className="flex justify-between items-center"><span className='flex items-center gap-2'><TreasureChest/> {item.nombre}</span> <span>x{item.cantidad || 1}</span></div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </ScrollArea>
                </div>
                <DialogFooter>
                    <Button onClick={onClose}>Continuar</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

// --- FIN DEL COMPONENTE BattleRewardsDialog INTEGRADO ---



const ADVERSARIES: Enemy[] = [INFERNAL_DRAGON_DUMMY, GOBLIN_DUMMY];


const SkillDetailsContent = ({ skill }: { skill: Habilidad }) => {
    const dotHocDisplayPowers = (skill: Habilidad) => {
        return skill.efectosSecundarios?.filter(e => e.tipo === 'DoT' || e.tipo === 'HoT');
    };

    return (
         <div className="space-y-3">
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
                    {ADVERSARIES.map(adv => <Button key={adv.id} variant={selectedAdversary?.id === adv.id ? 'default' : 'outline'} className="w-full" onClick={() => onSelect(adv)}>{adv.name}</Button>)}
                </div>
            </ScrollArea>
        </CardContent>
    </Card>
);

const DerivedStatsViewer = ({ personaje, bonuses, totalAttributes, onResourceChange }: { personaje: Personaje, bonuses: EquipmentBonuses, totalAttributes: any, onResourceChange: (type: 'mana'|'energia', amount: number) => void }) => {
    
    const relevantStats = CLASS_RELEVANT_STATS[personaje.clase] || { dots: [], hots: [], resistances: [] };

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
    
    const dotHotDefinitions = [
        { key: 'dañoQuemaduraPorTurno', label: 'Quemadura', tooltip: 'Daño de Fuego infligido por turno.', icon: <Flame className="size-4 text-orange-400" /> },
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
        { key: 'curacionRegeneracionPorTurno', label: 'Regeneración', tooltip: 'Cura HP por turno.', icon: <Heart className="size-4 text-green-500" /> },
        { key: 'restauracionManaPorTurno', label: 'Rest. Maná', tooltip: 'Restaura Maná por turno.', icon: <Sparkles className="size-4 text-blue-500" /> },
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
                                        {Math.ceil(personaje.statsDerivadas.hpActual)} / {personaje.statsDerivadas.hpMax}
                                        {personaje.statsDerivadas.escudo > 0 && ` (+${personaje.statsDerivadas.escudo})`}
                                    </span>
                                </div>
                            </div>
                           
                            {isMagicClass && (
                                <div className="flex items-center gap-2">
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <div className='text-blue-400'><Sparkles className="size-6"/></div>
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


type TrainingDashboardProps = {
    view?: 'builder' | 'arena';
    activeZone?: any;
}

export function TrainingDashboard({ view: initialView = 'builder', activeZone }: TrainingDashboardProps) {
    const [view, setView] = useState(initialView);
    
    const {
        personaje: personajeConStats,
        isLoading,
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
        handleUnequipSkill
    } = useSkillLogic(updatePersonajeState);
    
    const {
        enemy,
        setEnemy,
        isBattleArenaOpen,
        setIsBattleArenaOpen,
        battleLayouts,
        setBattleLayouts,
        isRewardsOpen,
        setIsRewardsOpen,
        battleResult,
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
    
    const handleSimulateWin = () => {
        handleBattleEnd('win', INVISIBLE_DUMMY_MONSTER.battleRewards);
    }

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
                onSkillExecute={handleSkillExecute}
                onItemExecute={handleItemExecute}
                onEnemyTurn={handleEnemyTurn}
                onFlee={handleFleeBattle}
                layouts={battleLayouts}
                setLayouts={setBattleLayouts}
            />
            <IntegratedBattleRewardsDialog 
                isOpen={isRewardsOpen}
                onClose={() => setIsRewardsOpen(false)}
                result={battleResult}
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
                        <div className='flex flex-wrap justify-between items-center bg-black/30 backdrop-blur-sm border-white/10 p-2 rounded-lg gap-2'>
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
                        
                        <Accordion type="multiple" defaultValue={['architect-tools']} className="w-full space-y-4">
                            <AccordionItem value="architect-tools" className="bg-black/20 border-yellow-400/50 rounded-lg px-4">
                                <AccordionTrigger className="text-xl font-semibold text-yellow-400">Herramientas del Arquitecto</AccordionTrigger>
                                <AccordionContent>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="char-level">Nivel de Personaje</Label>
                                            <Input id="char-level" type="number" value={charLevelInput} onChange={(e) => setCharLevelInput(e.target.value)} />
                                        </div>
                                         <div className="space-y-2">
                                            <Label htmlFor="job-level">Nivel de Job</Label>
                                            <Input id="job-level" type="number" value={jobLevelInput} onChange={(e) => setJobLevelInput(e.target.value)} />
                                        </div>
                                        <Button onClick={handleLevelChange} className="self-end">
                                            Aplicar Niveles
                                        </Button>
                                    </div>
                                    <div className='pt-4'>
                                        <Button variant="secondary" onClick={handleSimulateWin}>
                                            <Swords className="mr-2"/>Simular Victoria y Ver Recompensas
                                        </Button>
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
                                            <DerivedStatsViewer personaje={personajeConStats} bonuses={equipmentBonuses} totalAttributes={totalAttributes} onResourceChange={() => {}} />
                                        </TabsContent>
                                    </Tabs>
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
                                <AccordionTrigger className="text-xl font-semibold">Armería de Habilidades (Equipar)</AccordionTrigger>
                                <AccordionContent className="pt-4">
                                     <SkillArmory personaje={personajeConStats} onEquipSkill={handleEquipSkill} onUnequipSkill={handleUnequipSkill} />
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
