/**
 * @fileOverview El Crisol de Pruebas (v65.0 - La Crónica de Batalla).
 * Se ha purgado el uso de 'toast' para el log de batalla.
 * Ahora se pasa el log como prop a la BattleArena para ser renderizado
 * por la nueva consola de batalla flotante.
 */
'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import type { Personaje, EquipmentItem, AttributeBuildPreset, Habilidad, HabilidadAprendida, EquipmentBonuses, Enemy, BattleLogEntry, InventoryItem, DamageType } from '@/lib/types';
import { useAuth } from '@/components/auth-provider';
import { useNotification } from '@/hooks/useNotification';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Swords, Target, Settings, Shield, HelpCircle, BarChart3, ChevronDown, BookOpen, Hammer, Wind, Crosshair, BrainCircuit, Heart, Sparkles, SlidersHorizontal, Eye, Bot, Star, RotateCcw, Plus, Minus, HeartPulse } from 'lucide-react';
import Link from 'next/link';

import { AttributeManager } from '@/components/class-builder';
import { SimulationArmory } from '@/components/simulation-armory';
import { SkillAcademy } from '@/components/skill-academy';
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
import { calculateSkillDamage } from '@/lib/combat';
import { attributeIcons } from '@/lib/icons';

import { MONSTER_MANNEQUIN } from '@/lib/data/monsters/test/monster_mannequin';
import { INFERNAL_DRAGON_DUMMY } from '@/lib/data/monsters/test/infernal_dragon_dummy';
import { GOBLIN_DUMMY } from '@/lib/data/monsters/test/goblin_dummy';

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { ALL_SKILLS_MAP, ALL_SKILL_CHOICES } from '@/lib/data/test/skills';

import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Input } from './ui/input';
import { SavedBuildsViewer } from './class-builder';
import { Tooltip, TooltipProvider, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Progress } from './ui/progress';


const SOULS: Record<string, Partial<Personaje>> = {
    'codex-novice-test': NOVICE_SOUL, 'codex-warrior-test': WARRIOR_SOUL,
    'codex-mage-test': MAGE_SOUL, 'codex-priest-test': PRIEST_SOUL,
    'codex-ranger-test': RANGER_SOUL, 'codex-assassin-test': ASSASSIN_SOUL,
};

const ADVERSARIES: Enemy[] = [INFERNAL_DRAGON_DUMMY, GOBLIN_DUMMY];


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

    const isMagicClass = ['Mago', 'Sacerdote'].includes(personaje.clase);
    const isPhysicalClass = ['Guerrero', 'Guardabosques', 'Asesino'].includes(personaje.clase);
    
    const hpPercentage = (personaje.statsDerivadas.hpActual / personaje.statsDerivadas.hpMax) * 100;
    const manaPercentage = (personaje.statsDerivadas.manaMax > 0) ? (personaje.statsDerivadas.manaActual / personaje.statsDerivadas.manaMax) * 100 : 0;
    const energyPercentage = (personaje.statsDerivadas.energiaMax > 0) ? (personaje.statsDerivadas.energiaActual / personaje.statsDerivadas.energiaMax) * 100 : 0;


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
                                    <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white [text-shadow:0_0_4px_black]">
                                        {personaje.statsDerivadas.hpActual} / {personaje.statsDerivadas.hpMax}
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
                                            {personaje.statsDerivadas.manaActual} / {personaje.statsDerivadas.manaMax}
                                        </span>
                                    </div>
                                    <div className="flex gap-1">
                                        <Button size="icon" variant="outline" className="size-6" onClick={() => onResourceChange('mana', -10)}><Minus className="size-4" /></Button>
                                        <Button size="icon" variant="outline" className="size-6" onClick={() => onResourceChange('mana', 10)}><Plus className="size-4" /></Button>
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
                                            {personaje.statsDerivadas.energiaActual} / {personaje.statsDerivadas.energiaMax}
                                        </span>
                                    </div>
                                     <div className="flex gap-1">
                                        <Button size="icon" variant="outline" className="size-6" onClick={() => onResourceChange('energia', -10)}><Minus className="size-4" /></Button>
                                        <Button size="icon" variant="outline" className="size-6" onClick={() => onResourceChange('energia', 10)}><Plus className="size-4" /></Button>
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


const HeroMannequinPanel = ({ personaje, onClassChange, handleAttributeIncrease, handleResetAttributes, handleSaveBuild, handleLoadBuild, equipmentBonuses, totalAttributes, onEquipItem, onUnequipItem, onCheatGiveSet, onLearnSkill, onUpgradeSkill, onEquipSkill, onForgetSkill, onDowngradeSkill, onUnequipSkill, onUnequipAll, onClearInventory, onResourceChange }: any) => {
    const allPlayerCodex = Array.from(new Map([...(personaje.inventario?.equipamiento?.filter((i: EquipmentItem) => i.type === 'codex') || []), ...(personaje.equipo.codex ? [personaje.equipo.codex] : [])].map((item: any) => [item.id, item])).values());
    
    const classSkillChoices = ALL_SKILL_CHOICES[personaje.clase as keyof typeof ALL_SKILL_CHOICES] || {};
    const skillTiers = Object.entries(classSkillChoices);
    
    const getLearnCost = (skill: Habilidad, level: string | number) => {
        const classChoices = ALL_SKILL_CHOICES[personaje.clase as keyof typeof ALL_SKILL_CHOICES] || {};
        const tierSkills = classChoices[level as number] || [];
        const hasLearnedFromTier = tierSkills.some(s => personaje.habilidadesAprendidas.some((learned: HabilidadAprendida) => learned.habilidadId === s.id));
        const levelNum = typeof level === 'string' ? parseInt(level, 10) : level;
        
        if (!hasLearnedFromTier) {
            return 0;
        }

        if ((levelNum === 5 && personaje.clase === 'Novato') || (levelNum === 10 && personaje.clase !== 'Novato') || (levelNum === 20 && personaje.clase !== 'Novato')) {
            if (personaje.clase === 'Novato') return 5;
            if (levelNum === 10) return 10;
            if (levelNum === 20) return 20;
        }
        
        return 1;
    };
    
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
                <AccordionTrigger className="text-xl font-semibold">El Alma del Maniquí</AccordionTrigger>
                <AccordionContent>
                    <Tabs defaultValue="control" className="w-full pt-4">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="control"><SlidersHorizontal className="mr-2"/>Forja del Alma</TabsTrigger>
                            <TabsTrigger value="analysis"><Eye className="mr-2"/>Espejo del Alma</TabsTrigger>
                        </TabsList>
                        <TabsContent value="control" className="mt-4">
                            <div className="flex flex-col gap-6">
                                <AttributeManager personaje={personaje} onAttributeIncrease={handleAttributeIncrease} onResetAttributes={handleResetAttributes} onSaveBuild={handleSaveBuild} onLoadBuild={handleLoadBuild} />
                                <SavedBuildsViewer builds={personaje.buildsGuardadas} />
                            </div>
                        </TabsContent>
                        <TabsContent value="analysis" className="mt-4">
                            <DerivedStatsViewer personaje={personaje} bonuses={equipmentBonuses} totalAttributes={totalAttributes} onResourceChange={onResourceChange} />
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
            
            <AccordionItem value="skill-arsenal" className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg px-4">
                <AccordionTrigger className="text-xl font-semibold">Armería de Habilidades</AccordionTrigger>
                <AccordionContent className="pt-4">
                    <SkillAcademy 
                        personaje={personaje}
                        onUnequipSkill={onUnequipSkill}
                    />
                </AccordionContent>
            </AccordionItem>

            <AccordionItem value="skill-academy" className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg px-4">
                <AccordionTrigger className="text-xl font-semibold">Academia de Habilidades</AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                    <div className="flex justify-end items-center gap-2 p-2 rounded-md bg-secondary/50">
                        <span className="font-bold text-lg text-glow-primary">Puntos de Job (PJ) Disponibles:</span>
                        <span className="text-2xl font-bold text-primary">{personaje.job.puntosJob}</span>
                    </div>
                    <ScrollArea className='h-96 pr-2'>
                        {skillTiers.length > 0 ? skillTiers.map(([level, skills]) => {
                            const learnedFromTier = (skills as Habilidad[]).filter(skill => personaje.habilidadesAprendidas.some((learned: HabilidadAprendida) => learned.habilidadId === skill.id));
                            return (
                                <div key={level} className="mb-4">
                                    <div className='flex justify-between items-center mb-2'>
                                        <h4 className="font-bold text-lg text-primary">Nivel de Job {level}</h4>
                                        {learnedFromTier.length > 0 && (
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="destructive" size="sm"><RotateCcw className='mr-2'/> Olvidar</Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent>
                                                    {learnedFromTier.map(skill => (
                                                        <DropdownMenuItem key={`forget-${skill.id}`} onClick={() => onForgetSkill(skill.id, level)}>
                                                            Olvidar {skill.nombre}
                                                        </DropdownMenuItem>
                                                    ))}
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        )}
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {(skills as Habilidad[]).map(skill => {
                                            const learnedSkill = personaje.habilidadesAprendidas.find((learned: HabilidadAprendida) => learned.habilidadId === skill.id);
                                            const isLearned = !!learnedSkill;
                                            
                                            const renderAction = () => {
                                                if (!isLearned) {
                                                    const cost = getLearnCost(skill, level);
                                                    return (
                                                         <Button 
                                                            className="w-full"
                                                            onClick={() => onLearnSkill(skill, level)}
                                                            disabled={personaje.job.puntosJob < cost}
                                                        >
                                                            Aprender {cost > 0 ? `(Coste: ${cost} PJ)` : '(Gratis)'}
                                                        </Button>
                                                    );
                                                }
                                                
                                                const maxLevel = skill.maestria.efectosPorNivel.valor?.length || 1;
                                                
                                                return (
                                                    <div className="space-y-2">
                                                        {(skill.tipo === 'Daño Físico' || skill.tipo === 'Daño Mágico' || skill.tipo === 'Curación') && learnedSkill && (
                                                          <div className="text-center p-2 bg-primary/10 rounded-md">
                                                              <p className="text-sm font-bold text-primary">Poder Actual</p>
                                                              <p className="text-2xl font-black text-white">{calculateSkillDamage(personaje, skill, learnedSkill, totalAttributes).min}</p>
                                                          </div>
                                                        )}
                                                         {skill.tipo === 'Pasiva' && (
                                                            <div className="text-center p-2 bg-primary/10 rounded-md">
                                                                <p className="text-sm font-bold text-primary">Bono Actual</p>
                                                                <p className="text-2xl font-black text-white">+{skill.maestria.efectosPorNivel.valor[learnedSkill.nivelMaestria - 1]}</p>
                                                            </div>
                                                        )}

                                                        {Array.from({ length: maxLevel }, (_, i) => i + 1).map(lvl => {
                                                            const rawValue = skill.maestria.efectosPorNivel.valor[lvl-1];
                                                            let displayValue: string;
                                                            
                                                             if (skill.tipo === 'Pasiva') {
                                                                displayValue = `+${rawValue}`;
                                                            } else {
                                                                displayValue = `${rawValue}`;
                                                            }

                                                            return (
                                                                <div key={lvl} className={`flex justify-between items-center p-1 px-2 rounded ${learnedSkill.nivelMaestria === lvl ? 'bg-primary/20 border border-primary' : ''}`}>
                                                                    <span className={`font-semibold text-sm ${learnedSkill.nivelMaestria === lvl ? 'text-primary' : ''}`}>Nivel {lvl}</span>
                                                                    <span className='text-sm font-mono text-right'>
                                                                         Poder Base: {displayValue}
                                                                    </span>
                                                                </div>
                                                            )
                                                        })}
                                                         <div className="flex items-center justify-center gap-2 pt-2">
                                                            <Button size="icon" variant="outline" className='h-8 w-8' onClick={() => onDowngradeSkill(skill.id)} disabled={learnedSkill.nivelMaestria <= 1}>
                                                                <Minus className='h-4 w-4' />
                                                            </Button>
                                                            <div className="text-center font-bold">
                                                                Maestría {learnedSkill.nivelMaestria} / {maxLevel}
                                                            </div>
                                                            <Button size="icon" className='h-8 w-8' onClick={() => onUpgradeSkill(skill.id, 1)} disabled={personaje.job.puntosJob < (skill.maestria.costeMejora[learnedSkill.nivelMaestria -1] || Infinity) || learnedSkill.nivelMaestria >= maxLevel}>
                                                                <Plus className='h-4 w-4'/>
                                                            </Button>
                                                        </div>
                                                        <div className="text-center text-xs text-muted-foreground mt-1">
                                                          {learnedSkill.nivelMaestria < maxLevel ? `Coste para Nivel ${learnedSkill.nivelMaestria + 1}: ${skill.maestria.costeMejora[learnedSkill.nivelMaestria -1] || 0} PJ` : 'Nivel Máximo'}
                                                        </div>
                                                    </div>
                                                );
                                            };

                                            return (
                                                <Card key={skill.id} className={`bg-secondary/30 flex flex-col ${isLearned ? 'border-primary' : ''}`}>
                                                    <CardHeader>
                                                        <CardTitle>{skill.nombre}</CardTitle>
                                                         <CardDescription className="flex items-center gap-x-4">
                                                            <span>{skill.tipo}</span>
                                                            {skill.costeMana && <span className="flex items-center gap-1"><Sparkles className="text-blue-400" /> {skill.costeMana}</span>}
                                                            {skill.costeEnergia && <span className="flex items-center gap-1"><Hammer className="text-yellow-400" /> {skill.costeEnergia}</span>}
                                                        </CardDescription>
                                                    </CardHeader>
                                                    <CardContent className='flex-grow'>
                                                        <p className='text-sm'>{skill.descripcion}</p>
                                                    </CardContent>
                                                    <CardFooter>
                                                        {renderAction()}
                                                    </CardFooter>
                                                </Card>
                                            );
                                        })}
                                    </div>
                                </div>
                            );
                        }) : (
                            <p className="text-center text-muted-foreground p-4">Esta clase aún no tiene habilidades definidas en el grimorio.</p>
                        )}
                    </ScrollArea>
                </AccordionContent>
            </AccordionItem>

        </Accordion>
    </div>
    )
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
    const [isPlayerTurn, setIsPlayerTurn] = useState(true);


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
            if (savedState) setPersonaje(JSON.parse(savedState));
            else {
                const mannequin = JSON.parse(JSON.stringify(MANNEQUIN_BLUEPRINT));
                const soul = NOVICE_SOUL;
                const possessedMannequin = { ...mannequin, ...soul, inventario: INVENTARIO_PRUEBA_INICIAL };
                setPersonaje(possessedMannequin);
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
            const classChoices = ALL_SKILL_CHOICES[p_copy.clase as keyof typeof ALL_SKILL_CHOICES] || {};
            const tierSkills = classChoices[level as number] || [];
            const hasLearnedFromTier = tierSkills.some(s => p_copy.habilidadesAprendidas.some((learned: HabilidadAprendida) => learned.habilidadId === s.id));
            const levelNum = typeof level === 'string' ? parseInt(level, 10) : level;
            
            let cost = 0;
            if (!hasLearnedFromTier) {
                cost = 0;
            } else if ((levelNum === 5 && p_copy.clase === 'Novato') || (levelNum === 10 && p_copy.clase !== 'Novato') || (levelNum === 20 && p_copy.clase !== 'Novato')) {
                if (p_copy.clase === 'Novato') {
                    cost = 5;
                } else if (levelNum === 10) {
                    cost = 10;
                } else {
                    cost = 20;
                }
            } else {
                cost = 1;
            }


            if (p_copy.job.puntosJob < cost) {
                notify({ variant: 'destructive', title: 'Puntos de Job Insuficientes', description: `Necesitas ${cost} PJ para aprender esta habilidad.` });
                return p_copy;
            }

            p_copy.job.puntosJob -= cost;
            
            if (skill.tipo === 'Pasiva') {
                p_copy.habilidadesPasivasEquipadas.push({ habilidadId: skill.id, nivelMaestria: 1 });
            }
            
            p_copy.habilidadesAprendidas.push({ habilidadId: skill.id, nivelMaestria: 1 });
            notify({ title: "Habilidad Aprendida", description: `Has aprendido: ${skill.nombre}${cost > 0 ? ` (Coste: ${cost} PJ)`: ''}`});
            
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
                
                if (skillDef.tipo === 'Pasiva') {
                    const passiveInState = p_copy.habilidadesPasivasEquipadas.find((h: HabilidadAprendida) => h.habilidadId === skillId);
                    if(passiveInState) passiveInState.nivelMaestria = learnedSkill.nivelMaestria;
                }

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
                if ((levelNum === 5 && p_copy.clase === 'Novato') || (levelNum === 10 && p_copy.clase !== 'Novato') || (levelNum === 20 && p_copy.clase !== 'Novato')) {
                    if (p_copy.clase === 'Novato') {
                        totalRefund += 5;
                    } else if (levelNum === 10) {
                        totalRefund += 10;
                    } else {
                        totalRefund += 20;
                    }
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

    const handleEquipSkill = useCallback((skill: HabilidadAprendida, slot: number) => {
        updatePersonajeState(p => {
            const p_copy = JSON.parse(JSON.stringify(p));
            p_copy.habilidadesEquipadas = p_copy.habilidadesEquipadas.map((s: HabilidadAprendida | null) => s?.habilidadId === skill.habilidadId ? null : s);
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
        if (!personajeConStats || !enemy) {
            notify({ variant: 'destructive', title: 'Faltan Combatientes', description: 'Asegúrate de que tanto el héroe como el adversario estén listos.' });
            return;
        }
        setIsBattleArenaOpen(true);
    };

    const handleFleeBattle = () => {
        setIsBattleArenaOpen(false);
        notify({title: "Retirada Táctica", description: "Has abandonado el combate."});
    }

    const handleSkillExecute = useCallback((skillId: string, targets: (Personaje | Enemy)[]) => {
        const battleLog: BattleLogEntry[] = [];
        const damageEvents: any[] = [];
        
        if (!isPlayerTurn || !personajeConStats) return { damageEvents, battleLog };
        
        const skill = ALL_SKILLS_MAP[skillId];
        const learnedSkill = personajeConStats.habilidadesAprendidas.find(s => s.habilidadId === skillId);
        
        if (!skill || !learnedSkill) return { damageEvents, battleLog };

        const { min, max } = calculateSkillDamage(personajeConStats, skill, learnedSkill, totalAttributes);
        const damage = Math.round(Math.random() * (max - min + 1)) + min;
        
        battleLog.push({id: crypto.randomUUID(), message: `${personajeConStats.nombre} usa ${skill.nombre}.`});
        
        targets.forEach(target => {
            damageEvents.push({ id: crypto.randomUUID(), amount: damage, type: 'damage-max', isPlayerTarget: 'userId' in target });
            battleLog.push({ id: crypto.randomUUID(), message: `${target.name || (target as Personaje).nombre} recibe ${damage} de daño.`});
        });
        
        setIsPlayerTurn(false);
        
        setTimeout(() => {
            // Lógica del turno enemigo
            setIsPlayerTurn(true);
        }, 1500);

        return { damageEvents, battleLog };
    }, [isPlayerTurn, personajeConStats, totalAttributes]);

    const handleItemExecute = useCallback((itemId: string, targets: (Personaje | Enemy)[]) => {
        if (!isPlayerTurn) return;

        console.log(`Using item ${itemId} on ${targets.map(t => 'userId' in t ? t.nombre : t.name).join(', ')}`);
        
        setIsPlayerTurn(false);
        setTimeout(() => {
            console.log("Enemy's turn after item use");
            setIsPlayerTurn(true);
        }, 1500);
    }, [isPlayerTurn]);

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
                isPlayerTurn={isPlayerTurn}
                setPersonaje={setPersonaje}
                setEnemy={setEnemy}
            />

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
                        totalAttributes,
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
                        onResourceChange: handleResourceChange,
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
    
