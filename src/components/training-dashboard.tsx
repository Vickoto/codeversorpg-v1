/**
 * @fileOverview El Crisol de Pruebas (v94.0 - El Alma de la Maestría).
 * Se ha forjado la lógica de ganancia de XP, subida de nivel de maestría
 * y evolución de habilidades. El sistema de progresión por práctica ahora es funcional.
 */
'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import type { Personaje, EquipmentItem, AttributeBuildPreset, Habilidad, HabilidadAprendida, EquipmentBonuses, Enemy, BattleLogEntry, InventoryItem, DamageType } from '@/lib/types';
import { useAuth } from '@/components/auth-provider';
import { useNotification } from '@/hooks/useNotification';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Swords, Target, Settings, Shield, HelpCircle, BarChart3, ChevronDown, BookOpen, Hammer, Wind, Crosshair, BrainCircuit, Heart, Sparkles, SlidersHorizontal, Eye, Bot, Star, RotateCcw, Plus, Minus, HeartPulse, GraduationCap, Flame, Droplets, Bone, Waves, TestTube, Leaf, ShieldAlert, Zap, Hourglass, Syringe, Link as LinkIcon, Search } from 'lucide-react';
import Link from 'next/link';

import { AttributeManager } from '@/components/class-builder';
import { SimulationArmory } from '@/components/simulation-armory';
import { SkillAcademy } from '@/components/skill-academy';
import { SkillArmory } from '@/components/skill-armory';
import { BattleArena } from '@/components/battle-arena';
import { LayoutState } from '@/components/battle-simulation/battle-scene';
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
import { calculateSkillDamage, calculateDotHocPower } from '@/lib/combat';
import { attributeIcons } from '@/lib/icons';
import { CLASS_RELEVANT_STATS } from '@/lib/data/classes';


import { MONSTER_MANNEQUIN } from '@/lib/data/monsters/test/monster_mannequin';
import { INFERNAL_DRAGON_DUMMY } from '@/lib/data/monsters/test/infernal_dragon_dummy';
import { GOBLIN_DUMMY } from '@/lib/data/monsters/test/goblin_dummy';

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { ALL_SKILLS_MAP, ALL_SKILL_CHOICES, ALL_SKILLS_TEST } from '@/lib/data/test/skills';

import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Input } from './ui/input';
import { SavedBuildsViewer } from './class-builder';
import { Tooltip, TooltipProvider, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { useIsMobile } from '@/hooks/use-mobile';


const SOULS: Record<string, Partial<Personaje>> = {
    'codex-novice-test': NOVICE_SOUL, 'codex-warrior-test': WARRIOR_SOUL,
    'codex-mage-test': MAGE_SOUL, 'codex-priest-test': PRIEST_SOUL,
    'codex-ranger-test': RANGER_SOUL, 'codex-assassin-test': ASSASSIN_SOUL,
};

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

    const filteredSkills = useMemo(() => {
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
        { key: 'dañoVenenoPorTurno', label: 'Veneno', tooltip: 'Daño de Naturaleza infligido por turno.', icon: <TestTube className="size-4 text-green-400" /> },
        { key: 'dañoSangradoPorTurno', label: 'Sangrado', tooltip: 'Daño Físico que ignora parte de la armadura, infligido por turno.', icon: <Droplets className="size-4 text-red-500" /> },
        { key: 'dañoCorrupcionArcanaPorTurno', label: 'Corrupción Arcana', tooltip: 'Daño Mágico que aumenta el coste de maná del objetivo, por turno.', icon: <ShieldAlert className="size-4 text-purple-400" /> },
        { key: 'dañoMaldicionNecroticaPorTurno', label: 'Maldición Necrótica', tooltip: 'Daño de Oscuridad que reduce la curación recibida, por turno.', icon: <Bone className="size-4 text-gray-400" /> },
        { key: 'dañoCongelacionProfundaPorTurno', label: 'Congelación', tooltip: 'Daño de Hielo que reduce la agilidad del objetivo, por turno.', icon: <Waves className="size-4 text-blue-300" /> },
        { key: 'dañoElectrocuciónPorTurno', label: 'Electrocución', tooltip: 'Daño de Rayo por turno, puede saltar a otros enemigos.', icon: <Zap className="size-4 text-yellow-300" /> },
        { key: 'dañoDescomposicionAcidaPorTurno', label: 'Ácido', tooltip: 'Daño que reduce la defensa física del objetivo, por turno.', icon: <TestTube className="size-4 text-lime-500" /> },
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
    
    const hpPercentage = 100; // Forzado a 100% para visualización
    const manaPercentage = 100; // Forzado a 100% para visualización
    const energyPercentage = 100; // Forzado a 100% para visualización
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
                                        {personaje.statsDerivadas.hpMax} / {personaje.statsDerivadas.hpMax}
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
                                            {personaje.statsDerivadas.manaMax} / {personaje.statsDerivadas.manaMax}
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
                                            {personaje.statsDerivadas.energiaMax} / {personaje.statsDerivadas.energiaMax}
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
    const { user } = useAuth();
    const { notify } = useNotification();
    const [view, setView] = useState(initialView);
    const [personaje, setPersonaje] = useState<Personaje | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const [enemy, setEnemy] = useState<Enemy | null>(null);
    const [isBattleArenaOpen, setIsBattleArenaOpen] = useState(false);
    const [battleLayouts, setBattleLayouts] = useState<Record<string, LayoutState>>({});
    
    // Familiar State
    const [isFamiliarActive, setIsFamiliarActive] = useState(false);
    const [familiarAttackCounter, setFamiliarAttackCounter] = useState(0);

    // State for Architect Controls
    const [charLevelInput, setCharLevelInput] = useState('100');
    const [jobLevelInput, setJobLevelInput] = useState('50');

    const { stats: recalculatedStats, bonuses: equipmentBonuses, totalAttributes } = useMemo(() => {
        if (!personaje) return { stats: MANNEQUIN_BLUEPRINT.statsDerivadas, bonuses: {}, totalAttributes: MANNEQUIN_BLUEPRINT.atributos };
        return recalculateStats(personaje, ALL_SKILLS_MAP);
    }, [personaje]);

    const personajeConStats = useMemo(() => {
        if (!personaje) return null;
        let final = { ...personaje, statsDerivadas: recalculatedStats, nombre: personaje.clase };
        if (final.statsDerivadas.hpActual > final.statsDerivadas.hpMax) {
            final.statsDerivadas.hpActual = final.statsDerivadas.hpMax;
        }
        return final;
    }, [personaje, recalculatedStats]);


    const initializeMannequin = useCallback(() => {
        if (typeof window === 'undefined' || !user) return;
        try {
            const savedState = sessionStorage.getItem('trainingMannequin');
            const savedLayouts = sessionStorage.getItem('trainingLayouts');
            if (savedState) {
                const parsedState = JSON.parse(savedState);
                setPersonaje(parsedState);
                setCharLevelInput(String(parsedState.nivel));
                setJobLevelInput(String(parsedState.job.nivelJob));
            } else {
                const mannequin = JSON.parse(JSON.stringify(MANNEQUIN_BLUEPRINT));
                const soul = NOVICE_SOUL;
                const possessedMannequin = { ...mannequin, ...soul, inventario: INVENTARIO_PRUEBA_INICIAL };
                setPersonaje(possessedMannequin);
                setCharLevelInput(String(possessedMannequin.nivel));
                setJobLevelInput(String(possessedMannequin.job.nivelJob));
            }
            if (savedLayouts) setBattleLayouts(JSON.parse(savedLayouts));

        } catch (error) {
            console.error("Error al inicializar el maniquí:", error);
            sessionStorage.removeItem('trainingMannequin');
            sessionStorage.removeItem('trainingLayouts');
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

    useEffect(() => {
        if (Object.keys(battleLayouts).length > 0 && !isLoading) {
            sessionStorage.setItem('trainingLayouts', JSON.stringify(battleLayouts));
        }
    }, [battleLayouts, isLoading]);
    
    const updatePersonajeState = useCallback((updater: (p: Personaje) => Personaje) => {
        setPersonaje(prev => {
            if (!prev) return null;
            return updater(prev);
        })
    }, []);

    const handleLevelChange = useCallback(() => {
        const newCharLevel = parseInt(charLevelInput, 10);
        const newJobLevel = parseInt(jobLevelInput, 10);

        if (isNaN(newCharLevel) || isNaN(newJobLevel) || newCharLevel < 1 || newJobLevel < 1) {
            notify({ variant: 'destructive', title: 'Niveles Inválidos' });
            return;
        }

        updatePersonajeState(p => {
            const p_copy = { ...p };

            // Recalculate Attribute Points
            const baseAttributes = SOULS[p_copy.equipo.codex?.id || 'codex-novice-test']?.atributos || MANNEQUIN_BLUEPRINT.atributos;
            const spentAttributePoints = Object.keys(p_copy.atributos).reduce((acc, key) => {
                const attrKey = key as keyof typeof baseAttributes;
                return acc + (p_copy.atributos[attrKey] - (baseAttributes[attrKey] || 0));
            }, 0);
            p_copy.puntosDisponibles = (newCharLevel - 1) - spentAttributePoints;

            // Recalculate Job Points based on the new Law of Progression
            let totalJobPoints = 0;
            if (p_copy.clase === 'Novato') {
                // Ley del Novato (hasta nivel 10)
                const milestones = [
                    { level: 1, points: 1 }, { level: 2, points: 2 }, { level: 3, points: 3 },
                    { level: 4, points: 2 }, { level: 5, points: 5 }, { level: 6, points: 2 },
                    { level: 7, points: 3 }, { level: 8, points: 2 }, { level: 9, points: 3 },
                    { level: 10, points: 7 }
                ];
                for (let i = 1; i <= newJobLevel; i++) {
                    const milestone = milestones.find(m => m.level === i);
                    if(milestone) totalJobPoints += milestone.points;
                }
            } else {
                // Ley de Hitos para Clases Avanzadas
                for (let i = 1; i <= newJobLevel; i++) {
                    if (i % 10 === 0) totalJobPoints += 10;
                    else if (i % 5 === 0) totalJobPoints += 5;
                    else totalJobPoints += 2;
                }
            }
            
            const spentJobPoints = p_copy.habilidadesAprendidas.reduce((acc, h) => {
                 const skillDef = ALL_SKILLS_MAP[h.habilidadId];
                 if (!skillDef) return acc;
                 for (let i = 0; i < h.nivelMaestria - 1; i++) {
                     acc += skillDef.maestria.costeMejora[i] || 0;
                 }
                 return acc;
            }, 0);

            p_copy.job.puntosJob = totalJobPoints - spentJobPoints;
            p_copy.nivel = newCharLevel;
            p_copy.job.nivelJob = newJobLevel;
            
            notify({ title: 'Niveles Ajustados', description: `Personaje Nv. ${newCharLevel}, Job Nv. ${newJobLevel}` });
            return p_copy;
        });
    }, [charLevelInput, jobLevelInput, updatePersonajeState, notify]);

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
    
    const handleLearnSkill = useCallback((skill: Habilidad, level: string | number) => {
        updatePersonajeState(p => {
            let p_copy = JSON.parse(JSON.stringify(p));
            const skillDef = ALL_SKILLS_MAP[skill.id];
            if (!skillDef) return p_copy;

            // Lógica de coste de "Segunda Oportunidad"
            const classChoices = ALL_SKILL_CHOICES[p_copy.clase as keyof typeof ALL_SKILL_CHOICES] || {};
            const tierSkills = classChoices[level as number] || [];
            const hasLearnedFromTier = tierSkills.some(s => p_copy.habilidadesAprendidas.some((learned: HabilidadAprendida) => learned.habilidadId === s.id));
            const levelNum = typeof level === 'string' ? parseInt(level, 10) : level;
            
            let cost = 0;
            if (hasLearnedFromTier) {
                if (skillDef.esUltimate) {
                    if (levelNum === 5 && p_copy.clase === 'Novato') cost = 5;
                    else if (levelNum === 10) cost = 10;
                    else if (levelNum === 20) cost = 20;
                    else cost = 1; // Fallback, aunque no debería ocurrir
                } else {
                     cost = 1;
                }
            }

            if (p_copy.job.puntosJob < cost) {
                notify({ variant: 'destructive', title: 'Puntos de Job Insuficientes', description: `Necesitas ${cost} PJ para aprender esta habilidad.` });
                return p_copy;
            }
            p_copy.job.puntosJob -= cost;

            const newLearnedSkill: HabilidadAprendida = {
                habilidadId: skill.id,
                nivelMaestria: 1,
                xpMaestria: 0,
                xpProximoNivelMaestria: 100, // Valor inicial
            };

            // Ley del Pináculo Único: lógica para pasivas ultimate
            if (skillDef.tipo === 'Pasiva' && skillDef.esUltimate) {
                const currentUltimatePassive = p_copy.habilidadesPasivasEquipadas.find((h: HabilidadAprendida) => {
                    const existingSkillDef = ALL_SKILLS_MAP[h.habilidadId];
                    return existingSkillDef && existingSkillDef.esUltimate;
                });

                if (currentUltimatePassive) {
                    const oldSkillDef = ALL_SKILLS_MAP[currentUltimatePassive.habilidadId];
                    p_copy.habilidadesPasivasEquipadas = p_copy.habilidadesPasivasEquipadas.filter(
                        (h: HabilidadAprendida) => h.habilidadId !== currentUltimatePassive.habilidadId
                    );
                     if (oldSkillDef) {
                        notify({ title: "Pasiva Ultimate Reemplazada", description: `Se ha desequipado '${oldSkillDef.nombre}' para equipar '${skillDef.nombre}'.` });
                    }
                }
                p_copy.habilidadesPasivasEquipadas.push(newLearnedSkill);
            } else if (skillDef.tipo === 'Pasiva') {
                 p_copy.habilidadesPasivasEquipadas.push(newLearnedSkill);
            }
            
            p_copy.habilidadesAprendidas.push(newLearnedSkill);
            
            const notificationDescription = cost > 0
                ? `Has aprendido: ${skill.nombre} (Coste: ${cost} PJ)`
                : `Has aprendido: ${skill.nombre}`;
            
            notify({ title: "Habilidad Aprendida", description: notificationDescription });
            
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
            
            for (let i = 0; i < amount; i++) {
                const currentLevelIndex = learnedSkill.nivelMaestria - 1;
                if (learnedSkill.nivelMaestria >= maxLevel) {
                     notify({ variant: 'destructive', title: 'Mejora Fallida', description: 'La habilidad ya está al máximo nivel.' });
                     break;
                };

                const costForThisLevel = skillDef.maestria.costeMejora[currentLevelIndex];
                if (costForThisLevel === undefined) break;

                if (p_copy.job.puntosJob >= costForThisLevel) {
                    learnedSkill.nivelMaestria++;
                     p_copy.job.puntosJob -= costForThisLevel;
                } else {
                     notify({ variant: 'destructive', title: 'Mejora Fallida', description: 'No tienes suficientes Puntos de Job.' });
                    break;
                }
            }

            if (skillDef.tipo === 'Pasiva') {
                const passiveInState = p_copy.habilidadesPasivasEquipadas.find((h: HabilidadAprendida) => h.habilidadId === skillId);
                if(passiveInState) passiveInState.nivelMaestria = learnedSkill.nivelMaestria;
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
            
            if (skillDef.tipo === 'Pasiva') {
                const passiveInState = p_copy.habilidadesPasivasEquipadas.find((h: HabilidadAprendida) => h.habilidadId === skillId);
                if(passiveInState) passiveInState.nivelMaestria = skillInState.nivelMaestria;
            }

            notify({ title: "Habilidad Degradada", description: `Has recuperado ${refundCost} PJ de ${skillDef.nombre}.` });
            return p_copy;
        });
    }, [notify, updatePersonajeState]);
    
    const handleForgetSkill = useCallback((skillId: string, choiceLevel: string | number) => {
        updatePersonajeState(p => {
            let p_copy = JSON.parse(JSON.stringify(p));
            const skillToForget = p_copy.habilidadesAprendidas.find((h: HabilidadAprendida) => h.habilidadId === skillId);
            if (!skillToForget) return p_copy;

            const skillDef = ALL_SKILLS_MAP[skillId];
            if (!skillDef) return p_copy;
            
            const classChoices = ALL_SKILL_CHOICES[p_copy.clase as keyof typeof ALL_SKILL_CHOICES] || {};
            const tierSkills = classChoices[choiceLevel as number] || [];
            const learnedInTier = tierSkills.filter(skill => p_copy.habilidadesAprendidas.some(h => h.habilidadId === skill.id));
            const wasSecondChoice = learnedInTier.length > 1;

            let totalRefund = 0;
             if (wasSecondChoice) {
                const levelNum = typeof choiceLevel === 'string' ? parseInt(choiceLevel, 10) : choiceLevel;
                if(skillDef.tipo === 'Ultimate' || skillDef.esUltimate) {
                    if ((levelNum === 5 && p_copy.clase === 'Novato')) { totalRefund += 5; }
                    else if (levelNum === 10) { totalRefund += 10; }
                    else if (levelNum === 20) { totalRefund += 20; }
                    else { totalRefund += 1; }
                } else {
                     totalRefund += 1;
                }
            }
            
            for(let i=0; i < skillToForget.nivelMaestria - 1; i++) {
                totalRefund += skillDef.maestria.costeMejora[i] || 0;
            }

            p_copy.habilidadesAprendidas = p_copy.habilidadesAprendidas.filter((h: HabilidadAprendida) => h.habilidadId !== skillId);
            p_copy.habilidadesEquipadas = p_copy.habilidadesEquipadas.map((h: HabilidadAprendida | null) => h?.habilidadId === skillId ? null : h);
            p_copy.habilidadesPasivasEquipadas = p_copy.habilidadesPasivasEquipadas.filter((h: HabilidadAprendida) => h.habilidadId !== skillId);
            p_copy.job.puntosJob += totalRefund;
            
            notify({ title: "Habilidad Olvidada", description: `Has olvidado ${skillDef?.nombre} y recuperado ${totalRefund} PJ.` });
            return p_copy;
        });
    }, [notify, updatePersonajeState]);

    const handleEquipSkill = useCallback((skill: HabilidadAprendida) => {
        updatePersonajeState(p => {
            const p_copy = JSON.parse(JSON.stringify(p));
            
            if (p_copy.habilidadesEquipadas.some((s: HabilidadAprendida | null) => s?.habilidadId === skill.habilidadId)) {
                notify({ variant: 'destructive', title: 'Habilidad ya equipada' });
                return p_copy;
            }

            const freeSlotIndex = p_copy.habilidadesEquipadas.findIndex((s: HabilidadAprendida | null) => s === null);
            
            if (freeSlotIndex !== -1) {
                p_copy.habilidadesEquipadas[freeSlotIndex] = skill;
                notify({ title: "Habilidad Equipada", description: `${ALL_SKILLS_MAP[skill.habilidadId]?.nombre} equipada en la ranura ${freeSlotIndex + 1}.` });
            } else {
                notify({ variant: 'destructive', title: 'Sin Ranuras Libres', description: 'Desequipa una habilidad para hacer espacio.' });
            }
            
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
        if (!personajeConStats || !enemy) {
            notify({ variant: 'destructive', title: 'Faltan Combatientes', description: 'Asegúrate de que tanto el héroe como el adversario estén listos.' });
            return;
        }
        setIsFamiliarActive(false);
        setFamiliarAttackCounter(0);
        setIsBattleArenaOpen(true);
    };

    const handleFleeBattle = () => {
        setIsBattleArenaOpen(false);
        notify({title: "Retirada Táctica", description: "Has abandonado el combate."});
    }

    const handleSkillExecute = useCallback((skillId: string, targets: (Personaje | Enemy)[]) => {
        const battleLog: BattleLogEntry[] = [];
        const damageEvents: any[] = [];
        let familiarEvents: any[] = [];
        let familiarLog: BattleLogEntry[] = [];

        if (!personajeConStats) return { damageEvents, battleLog, familiarEvents, familiarLog };

        updatePersonajeState(p => {
            let p_copy = JSON.parse(JSON.stringify(p));
            const skillDef = ALL_SKILLS_MAP[skillId];
            if (!skillDef || skillDef.tipo === 'Pasiva') return p_copy;

            const learnedSkill = p_copy.habilidadesAprendidas.find((h: HabilidadAprendida) => h.habilidadId === skillId);
            if (!learnedSkill) return p_copy;

            // --- Lógica de Ganancia de XP de Maestría ---
            const xpGainMapping: Record<number, number> = { 1: 10, 2: 8, 3: 6, 4: 5 };
            const xpGained = xpGainMapping[learnedSkill.nivelMaestria] || 4;
            learnedSkill.xpMaestria += xpGained;
            notify({title: 'Maestría Aumentada', description: `${skillDef.nombre} ha ganado ${xpGained} XP.`});
            
            // --- Lógica de Subida de Nivel y Evolución ---
            if (learnedSkill.xpMaestria >= learnedSkill.xpProximoNivelMaestria) {
                learnedSkill.nivelMaestria += 1;
                learnedSkill.xpMaestria = 0;

                const xpNextLevelMapping: Record<number, number> = { 2: 150, 3: 250, 4: 400 };
                learnedSkill.xpProximoNivelMaestria = xpNextLevelMapping[learnedSkill.nivelMaestria] || learnedSkill.xpProximoNivelMaestria;
                
                notify({title: '¡Maestría Mejorada!', description: `${skillDef.nombre} ha alcanzado el Nivel de Maestría ${learnedSkill.nivelMaestria}.`});

                // Evolución
                if (skillDef.evoluciones && learnedSkill.nivelMaestria >= skillDef.evoluciones.nivelMaestriaRequerido) {
                    const nextSkillId = skillDef.evoluciones.siguienteHabilidadId;
                    const nextSkillDef = ALL_SKILLS_MAP[nextSkillId];
                    if (nextSkillDef) {
                        // Olvidar la habilidad actual y aprender la nueva
                        p_copy.habilidadesAprendidas = p_copy.habilidadesAprendidas.filter(h => h.habilidadId !== skillId);
                        p_copy.habilidadesAprendidas.push({
                            habilidadId: nextSkillId,
                            nivelMaestria: 1,
                            xpMaestria: 0,
                            xpProximoNivelMaestria: 100, // XP para la primera maestría de la nueva habilidad
                        });
                        
                        // Actualizar si estaba equipada
                        const equippedIndex = p_copy.habilidadesEquipadas.findIndex(h => h?.habilidadId === skillId);
                        if (equippedIndex !== -1) {
                            p_copy.habilidadesEquipadas[equippedIndex]!.habilidadId = nextSkillId;
                        }

                        notify({title: '¡EVOLUCIÓN!', description: `${skillDef.nombre} ha evolucionado a ${nextSkillDef.nombre}!`});
                    }
                }
            }
            return p_copy;
        });

        // Lógica de daño y efectos...
        if (skillId === 'skill-mage-arcane-familiar') {
            setIsFamiliarActive(true);
            setFamiliarAttackCounter(0);
            battleLog.push({ id: crypto.randomUUID(), message: `${personajeConStats.nombre} invoca a su Familiar Arcano!` });
        } else {
            const damage = calculateSkillDamage(personajeConStats, skillDef, learnedSkill, totalAttributes);
            battleLog.push({id: crypto.randomUUID(), message: `${personajeConStats.nombre} usa ${skillDef.nombre}.`});
            targets.forEach(target => {
                damageEvents.push({ id: crypto.randomUUID(), amount: damage, type: 'damage-max', isPlayerTarget: 'userId' in target });
                battleLog.push({id: crypto.randomUUID(), message: `¡Inflige ${damage} de daño a ${'userId' in target ? target.nombre : target.name}!`});
            });
        }
        
        if (isFamiliarActive) {
             const newCounter = familiarAttackCounter + 1;
            setFamiliarAttackCounter(newCounter);
            if (newCounter % 2 === 0) {
                const familiarDamage = personajeConStats.statsDerivadas.dañoFamiliarArcanoPorTurno || 0;
                if (familiarDamage > 0) {
                    const familiarTarget = targets.find(t => !('userId' in t));
                    if (familiarTarget) {
                        familiarEvents.push({ id: crypto.randomUUID(), amount: familiarDamage, type: 'damage-crit', isPlayerTarget: false });
                        familiarLog.push({ id: crypto.randomUUID(), message: `El Familiar Arcano ataca a ${familiarTarget.name} por ${familiarDamage} de daño arcano.` });
                    }
                }
            }
        }
        return { damageEvents, battleLog, familiarEvents, familiarLog };

    }, [personajeConStats, totalAttributes, isFamiliarActive, familiarAttackCounter, updatePersonajeState, notify]);

    const handleItemExecute = useCallback((itemId: string, targets: (Personaje | Enemy)[]) => {
       // Lógica de uso de objeto aquí
    }, []);


    const handleResourceChange = useCallback((type: 'mana' | 'energia', amount: number) => {
        updatePersonajeState(p => {
            const p_copy = JSON.parse(JSON.stringify(p));
            if (type === 'mana') {
                p_copy.statsDerivadas.manaActual = Math.max(0, Math.min(p_copy.statsDerivadas.manaMax, p_copy.statsDerivadas.manaActual + amount));
            } else if (type === 'energia') {
                 p_copy.statsDerivadas.energiaActual = Math.max(0, Math.min(p_copy.statsDerivadas.energiaMax, p_copy.statsDerivadas.energiaActual + amount));
            }
            return p_copy;
        });
    }, [updatePersonajeState]);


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
                onFlee={handleFleeBattle}
                layouts={battleLayouts}
                setLayouts={setBattleLayouts}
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
                        
                        <Accordion type="multiple" defaultValue={['skill-academy']} className="w-full space-y-4">
                            <AccordionItem value="architect-tools" className="bg-black/20 border-white/10 rounded-lg px-4">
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
                                </AccordionContent>
                            </AccordionItem>
                             <AccordionItem value="attributes" className="bg-black/20 border-white/10 rounded-lg px-4">
                                <AccordionTrigger className="text-xl font-semibold">Atributos y Estadísticas</AccordionTrigger>
                                <AccordionContent>
                                    <Tabs defaultValue="control" className="w-full pt-4">
                                        <TabsList className="grid w-full grid-cols-2">
                                            <TabsTrigger value="control"><SlidersHorizontal className="mr-2"/>Forja de Atributos</TabsTrigger>
                                            <TabsTrigger value="analysis"><Eye className="mr-2"/>Espejo del Alma</TabsTrigger>
                                        </TabsList>
                                        <TabsContent value="control" className="mt-4">
                                            <div className="flex flex-col gap-6">
                                                <AttributeManager personaje={personajeConStats} onAttributeIncrease={handleAttributeIncrease} onResetAttributes={handleResetAttributes} onSaveBuild={handleSaveBuild} onLoadBuild={handleLoadBuild} />
                                                <SavedBuildsViewer builds={personajeConStats.buildsGuardadas} />
                                            </div>
                                        </TabsContent>
                                        <TabsContent value="analysis" className="mt-4">
                                            <DerivedStatsViewer personaje={personajeConStats} bonuses={equipmentBonuses} totalAttributes={totalAttributes} onResourceChange={handleResourceChange} />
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
    