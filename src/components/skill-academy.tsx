/**
 * @fileOverview La Academia de Habilidades (v13.0 - Renacimiento).
 * Se reconstruye por completo la interfaz y la lógica para seguir las
 * reglas de diseño establecidas y corregir todos los errores previos.
 */

'use client';

import React, { useState, useMemo } from 'react';
import type { Personaje, Habilidad, EquipmentItem, HabilidadAprendida, EquipmentBonuses } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { BookOpen, Diamond, PlusCircle, Sparkles, Star, Swords, Zap, Minus, RotateCcw, BrainCircuit, HelpCircle, Check, CircleOff } from 'lucide-react';
import { Separator } from './ui/separator';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { attributeIcons } from '@/lib/icons';
import { calculateSkillDamage } from '@/lib/combat';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { 
    ALL_SKILLS_MAP,
    NOVICE_SKILL_CHOICES, WARRIOR_SKILL_CHOICES, MAGE_SKILL_CHOICES, 
    PRIEST_SKILL_CHOICES, RANGER_SKILL_CHOICES, ASSASSIN_SKILL_CHOICES,
    ALL_NOVICE_SKILLS, ALL_WARRIOR_SKILLS, ALL_MAGE_SKILLS,
    ALL_PRIEST_SKILLS, ALL_RANGER_SKILLS, ALL_ASSASSIN_SKILLS
} from '@/lib/data/skills';

const CLASS_SKILL_CHOICES_MAP: Record<string, Record<number, Habilidad[]>> = {
    'Novato': NOVICE_SKILL_CHOICES,
    'Guerrero': WARRIOR_SKILL_CHOICES,
    'Mago': MAGE_SKILL_CHOICES,
    'Sacerdote': PRIEST_SKILL_CHOICES,
    'Guardabosques': RANGER_SKILL_CHOICES,
    'Asesino': ASSASSIN_SKILL_CHOICES,
};

const CLASS_SKILLS_MAP: Record<string, Habilidad[]> = {
    'Novato': ALL_NOVICE_SKILLS,
    'Guerrero': ALL_WARRIOR_SKILLS,
    'Mago': ALL_MAGE_SKILLS,
    'Sacerdote': ALL_PRIEST_SKILLS,
    'Guardabosques': ALL_RANGER_SKILLS,
    'Asesino': ALL_ASSASSIN_SKILLS,
};


const EquippedSkills = ({ personaje, onEquip, onUnequip }: { 
    personaje: Personaje; 
    onEquip: (skill: HabilidadAprendida, slot: number) => void;
    onUnequip: (slot: number) => void;
}) => {
    const getSkillById = (id: string) => ALL_SKILLS_MAP[id];

    const slots = [
        { key: 0 }, { key: 1 }, { key: 2 },
        { key: 3 }, { key: 4 } // Ultimate slot
    ] as const;

    const availableToEquip = (personaje.habilidadesAprendidas || []).filter(ls => {
        const skillInfo = getSkillById(ls.habilidadId);
        if (!skillInfo) return false;
        const isEquipped = (personaje.habilidadesEquipadas || []).some(equipped => equipped?.habilidadId === ls.habilidadId);
        return skillInfo.tipo !== 'Pasiva' && !isEquipped;
    });

    return (
        <Card className="bg-secondary/30 h-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Swords />Habilidades Equipadas</CardTitle>
                <CardDescription>Tu arsenal para el combate. La 5ta ranura es solo para Ultimates.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
                {slots.map(({ key: index }) => {
                    const isUltimateSlot = index === 4;
                    const habilidadEquipada = personaje.habilidadesEquipadas[index];
                    const habilidad = habilidadEquipada ? getSkillById(habilidadEquipada.habilidadId) : null;
                    
                    const filteredAvailableToEquip = availableToEquip.filter(ls => {
                        const skillInfo = getSkillById(ls.habilidadId);
                        if (!skillInfo) return false;
                        return isUltimateSlot ? skillInfo?.tipo === 'Ultimate' : skillInfo?.tipo !== 'Ultimate';
                    });
                    
                    return (
                        <Dialog key={index}>
                            <div className="flex items-center gap-2">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" className="w-full h-auto p-2 rounded-md bg-background/50 flex justify-between items-center min-h-[50px]">
                                            {habilidad ? (
                                                    <div className='flex-grow text-left'>
                                                        <p className='font-bold flex items-center gap-1'>{isUltimateSlot && <Diamond className="inline-block text-yellow-400 size-4"/>}{habilidad.nombre}</p>
                                                        <p className='text-xs text-muted-foreground'>Maestría Nv. {habilidadEquipada?.nivelMaestria}</p>
                                                    </div>
                                            ) : (
                                                    <p className='text-muted-foreground'>
                                                        {isUltimateSlot ? "Ranura Ultimate Vacía" : `Ranura ${index + 1} Vacía`}
                                                    </p>
                                            )}
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="w-[--radix-dropdown-menu-trigger-width]">
                                        {filteredAvailableToEquip.map(learnedSkill => {
                                            const skillInfo = getSkillById(learnedSkill.habilidadId);
                                            return (
                                                <DropdownMenuItem key={learnedSkill.habilidadId} onClick={() => onEquip(learnedSkill, index)}>
                                                    {skillInfo?.nombre} (Nv. {learnedSkill.nivelMaestria})
                                                </DropdownMenuItem>
                                            )
                                        })}
                                        {habilidad && <DropdownMenuItem onClick={() => onUnequip(index)} className="text-destructive"><CircleOff className="mr-2"/>Desequipar</DropdownMenuItem>}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                {habilidad && (
                                <DialogTrigger asChild>
                                    <Button variant="ghost" size="icon"><HelpCircle className="size-5"/></Button>
                                </DialogTrigger>
                                )}
                            </div>
                             {habilidad && habilidadEquipada && (
                                <DialogContent>
                                     <DialogHeader>
                                        <DialogTitle className="text-2xl text-glow-primary">{habilidad.nombre}</DialogTitle>
                                        <DialogDescription>{habilidad.descripcion}</DialogDescription>
                                    </DialogHeader>
                                    <SkillCardDialogContent skill={habilidad} personaje={personaje} equipmentBonuses={equipmentBonuses} learnedInfo={habilidadEquipada} isLearned={true} />
                                </DialogContent>
                            )}
                        </Dialog>
                    )
                })}
            </CardContent>
        </Card>
    );
};

const Spellbook = ({ personaje, equipmentBonuses, onLearn, onUpgrade, onDowngrade, onForget }: { 
    personaje: Personaje;
    equipmentBonuses: EquipmentBonuses;
    onLearn: (skill: Habilidad, choiceLevel: number) => void;
    onUpgrade: (skillId: string, amount: number) => void;
    onDowngrade: (skillId: string) => void;
    onForget: (skillId: string, choiceLevel: number) => void;
}) => {
    const SKILL_CHOICES = CLASS_SKILL_CHOICES_MAP[personaje.clase] || {};
    const ALL_CLASS_SKILLS = CLASS_SKILLS_MAP[personaje.clase] || [];

    const learnedSkillIds = new Set((personaje.habilidadesAprendidas || []).map(h => h.habilidadId));

    return (
        <Card className="bg-secondary/30 h-full flex-grow min-h-0 flex flex-col">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><BookOpen />Libro de Hechizos de: {personaje.clase}</CardTitle>
                 <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2'>
                    <CardDescription>Aprende y mejora tus habilidades.</CardDescription>
                     <span className="font-bold text-primary shrink-0">Puntos de Job (PJ): {personaje.job.puntosJob}</span>
                </div>
            </CardHeader>
            <CardContent className="flex-grow min-h-0">
                <ScrollArea className="h-full pr-4">
                    {Object.entries(SKILL_CHOICES).map(([level, choices]) => {
                         const choiceLevel = parseInt(level, 10);
                         if (personaje.job.nivelJob < choiceLevel) return null;

                         const learnedSkillFromChoice = choices.find(c => learnedSkillIds.has(c.id));
                        
                        return(
                            <div key={level} className="mb-6">
                                 <h4 className="text-lg font-semibold mb-2 border-b border-primary/20 pb-1 flex justify-between items-center">
                                    <span>Elección de Nivel de Job {level}</span>
                                     {learnedSkillFromChoice && (
                                         <Button onClick={() => onForget(learnedSkillFromChoice.id, choiceLevel)} variant="destructive" size="sm">
                                             <RotateCcw className="mr-2"/>Olvidar
                                         </Button>
                                     )}
                                </h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                     {choices.map(skill => {
                                        const isLearned = learnedSkillFromChoice?.id === skill.id;
                                        return <SkillCard key={skill.id} {...{skill, personaje, equipmentBonuses, learnedInfo: learnedSkillFromChoice, isLearned, onLearn, onUpgrade, onDowngrade, onForget, isChoiceMade: !!learnedSkillFromChoice && !isLearned }} />
                                     })}
                                </div>
                            </div>
                        )
                    })}
                     <Separator className="my-6" />
                    {/* Habilidades Ultimate */}
                    <h4 className="text-lg font-semibold mb-2 border-b border-primary/20 pb-1">Habilidades Ultimate</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {ALL_CLASS_SKILLS.filter(s => s.tipo === 'Ultimate').map(skill => {
                         const learnedInfo = (personaje.habilidadesAprendidas || []).find(h => h.habilidadId === skill.id);
                         const isLearned = !!learnedInfo;
                         const canLearn = personaje.job.nivelJob >= skill.nivelRequerido;

                        if (!isLearned && !canLearn) return null;

                        return(
                             <SkillCard key={skill.id} {...{skill, personaje, equipmentBonuses, learnedInfo: isLearned ? learnedInfo : undefined, isLearned, onLearn, onUpgrade, onDowngrade, onForget, isChoiceMade: false }} />
                        )
                    })}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    );
};

const SkillCardDialogContent = ({ skill, personaje, equipmentBonuses, learnedInfo, isLearned }: { 
    skill: Habilidad;
    personaje: Personaje;
    equipmentBonuses: EquipmentBonuses;
    learnedInfo?: HabilidadAprendida;
    isLearned: boolean;
}) => {
    const isDamageSkill = skill.tipo === 'Daño Físico' || skill.tipo === 'Daño Mágico' || skill.tipo === 'Curación';
    const calculatedDamage = isLearned && isDamageSkill ? calculateSkillDamage(personaje, skill, learnedInfo) : null;
    
    return (
        <div className="space-y-4">
            {isLearned && learnedInfo ? (
                <>
                    <p>Nivel de Maestría: <span className="font-bold text-primary">{learnedInfo?.nivelMaestria} / {skill.maestria.efectosPorNivel.valor?.length || 'MAX'}</span></p>
                    {skill.maestria.efectosPorNivel.valor && (
                        <div className="text-center space-y-1 p-4 bg-secondary/30 rounded-md">
                            <p className="text-sm text-muted-foreground">Progresión de Poder</p>
                            <div className="flex justify-center gap-2">
                                {skill.maestria.efectosPorNivel.valor?.map((val, i) => (
                                    <span key={i} className={`font-bold p-1 rounded-sm ${learnedInfo?.nivelMaestria === i+1 ? 'text-glow-primary text-lg bg-primary/20' : 'text-muted-foreground text-base'}`}>{val}</span>
                                ))}
                            </div>
                        </div>
                    )}
                     {isDamageSkill && calculatedDamage && (
                         <div className="text-center space-y-1 p-4 bg-secondary/30 rounded-md">
                            <p className="text-sm text-muted-foreground">Poder Calculado (con stats actuales)</p>
                            <p className="text-2xl font-bold text-glow-primary">{calculatedDamage.min} - {calculatedDamage.max}</p>
                         </div>
                    )}
                </>
            ) : (
                <p className="text-muted-foreground text-center">Aprende esta habilidad para ver sus detalles de maestría.</p>
            )}
        </div>
    )
}

const SkillCard = ({ skill, personaje, equipmentBonuses, learnedInfo, isLearned, onLearn, onUpgrade, onDowngrade, onForget, isChoiceMade }: {
    skill: Habilidad;
    personaje: Personaje;
    equipmentBonuses: EquipmentBonuses;
    learnedInfo?: HabilidadAprendida;
    isLearned: boolean;
    onLearn: (skill: Habilidad, choiceLevel: number) => void;
    onUpgrade: (skillId: string, amount: number) => void;
    onDowngrade: (skillId: string) => void;
    onForget: (skillId: string, choiceLevel: number) => void;
    isChoiceMade: boolean;
}) => {
    const [pointsToUpgrade, setPointsToUpgrade] = useState(1);
    const costForNextLevel = learnedInfo && skill.maestria.costeMejora.length > learnedInfo.nivelMaestria -1 ? (skill.maestria.costeMejora[learnedInfo.nivelMaestria -1] ?? Infinity) : 0;
    const canUpgrade = personaje.job.puntosJob >= costForNextLevel;
    const isMaxLevel = learnedInfo && skill.maestria.efectosPorNivel.valor && learnedInfo.nivelMaestria >= skill.maestria.efectosPorNivel.valor.length;

    return(
    <Dialog>
        <DialogTrigger asChild>
            <Card className={`bg-background/40 hover:border-primary transition-colors h-full flex flex-col ${isChoiceMade ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}>
                <CardHeader>
                    <CardTitle className="text-base flex justify-between items-start">
                        <span className="flex items-center gap-2">
                             {skill.tipo === 'Pasiva' && <Zap className="text-accent"/>}
                             {skill.nombre}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                            <TooltipProvider>
                                {skill.escalaCon?.map(escala => (
                                    <Tooltip key={escala.atributo}>
                                        <TooltipTrigger>
                                            <span className="text-muted-foreground">{attributeIcons[escala.atributo as keyof Personaje['atributos']]}</span>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>Escala con {escala.atributo}</p>
                                        </TooltipContent>
                                    </Tooltip>
                                ))}
                            </TooltipProvider>
                        </div>
                    </CardTitle>
                </CardHeader>
                <CardContent className="h-12 flex-grow">
                     {isLearned && learnedInfo && (
                        <SkillCardDialogContent skill={skill} personaje={personaje} equipmentBonuses={equipmentBonuses} learnedInfo={learnedInfo} isLearned={isLearned} />
                    )}
                </CardContent>
                <CardFooter>
                    {isLearned ? (
                         <Button variant="secondary" className="w-full" size="sm">Ver Detalles</Button>
                    ) : (
                        <Button onClick={(e) => { e.stopPropagation(); onLearn(skill, skill.nivelRequerido); }} disabled={isChoiceMade} size="sm" className="w-full">
                            Aprender
                        </Button>
                    )}
                </CardFooter>
            </Card>
        </DialogTrigger>
        <DialogContent className="bg-black/50 backdrop-blur-sm border-white/10">
            <DialogHeader>
                <DialogTitle className="text-2xl text-glow-primary flex items-center gap-2">
                    {skill.tipo === 'Pasiva' && <Zap className="text-accent"/>}
                    {skill.tipo === 'Ultimate' && <Diamond className="text-yellow-400"/>}
                    {skill.nombre}
                </DialogTitle>
                <DialogDescription>{skill.descripcion}</DialogDescription>
            </DialogHeader>
             {isLearned && learnedInfo ? (
                <div className="space-y-4">
                    <SkillCardDialogContent skill={skill} personaje={personaje} equipmentBonuses={equipmentBonuses} learnedInfo={learnedInfo} isLearned={isLearned} />
                    <div className="flex flex-col sm:flex-row gap-2 w-full">
                        <Button onClick={() => onDowngrade(skill.id)} size="lg" variant="outline" className="flex-1" disabled={!learnedInfo || learnedInfo.nivelMaestria <= 1}><Minus className="mr-2"/>Bajar Nivel</Button>
                         <div className="flex gap-1 items-center flex-1">
                            <Input 
                                type="number"
                                value={pointsToUpgrade}
                                onChange={(e) => setPointsToUpgrade(parseInt(e.target.value, 10) || 1)}
                                min="1"
                                className="w-16 h-full text-center"
                            />
                            <Button onClick={() => onUpgrade(skill.id, pointsToUpgrade)} className="flex-1" size="lg" disabled={!canUpgrade || isMaxLevel}>
                                {isMaxLevel ? 'MAX' : `Mejorar`}
                            </Button>
                        </div>
                    </div>
                </div>
            ) : (
                <div>
                     <Button onClick={(e) => { e.stopPropagation(); onLearn(skill, skill.nivelRequerido); }} disabled={isChoiceMade} className="w-full">
                        Aprender Habilidad
                    </Button>
                </div>
            )}
        </DialogContent>
    </Dialog>
)};

const PassiveSkillsPanel = ({ personaje }: { personaje: Personaje }) => {
    const passiveSkills = (personaje.habilidadesAprendidas || []).filter(learnedSkill => {
        const skillDef = ALL_SKILLS_MAP[learnedSkill.habilidadId];
        return skillDef && skillDef.tipo === 'Pasiva';
    });

    return (
        <Card className="bg-secondary/30">
             <CardHeader>
                <CardTitle className="flex items-center gap-2"><Zap />Habilidades Pasivas</CardTitle>
                <CardDescription>Bendiciones que mejoran a tu personaje de forma permanente.</CardDescription>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-full max-h-48 pr-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                         {passiveSkills.length > 0 ? passiveSkills.map((passive, i) => {
                            const skill = ALL_SKILLS_MAP[passive.habilidadId];
                            if (!skill) return null;
                            return (
                                <Dialog key={i}>
                                    <DialogTrigger asChild>
                                        <div className="p-2 rounded-md bg-background/50 flex items-center min-h-[56px] cursor-pointer">
                                            {skill ? (
                                                <div>
                                                    <p className="font-bold text-sm">{skill.nombre}</p>
                                                    <p className="text-xs text-muted-foreground">Nivel {passive.nivelMaestria}</p>
                                                </div>
                                            ) : (
                                                <p className="text-xs text-muted-foreground">Ranura pasiva vacía</p>
                                            )}
                                        </div>
                                    </DialogTrigger>
                                     {skill && (
                                        <DialogContent className="bg-black/50 backdrop-blur-sm border-white/10">
                                            <DialogHeader>
                                                <DialogTitle className="text-2xl text-glow-primary flex items-center gap-2"><Zap className="text-accent"/>{skill.nombre}</DialogTitle>
                                                <DialogDescription>{skill.descripcion}</DialogDescription>
                                            </DialogHeader>
                                            <SkillCardDialogContent skill={skill} personaje={personaje} equipmentBonuses={equipmentBonuses} learnedInfo={passive} isLearned={true} />
                                        </DialogContent>
                                    )}
                                </Dialog>
                            )
                         }) : <p className="text-sm text-muted-foreground col-span-2 text-center p-8">No has aprendido ninguna habilidad pasiva.</p>}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    )
}

export function SkillAcademy({ personaje, equipmentBonuses, onLearnSkill, onUpgradeSkill, onEquipSkill, onForgetSkill, onDowngradeSkill, onUnequipSkill }: { 
    personaje: Personaje; 
    equipmentBonuses: EquipmentBonuses;
    onClassChange: (codex: EquipmentItem) => void; 
    onLearnSkill: (skill: Habilidad, choiceLevel: number) => void;
    onUpgradeSkill: (skillId: string, amount: number) => void;
    onDowngradeSkill: (skillId: string) => void;
    onEquipSkill: (skill: HabilidadAprendida, slot: number) => void;
    onForgetSkill: (skillId: string, choiceLevel: number) => void;
    onUnequipSkill: (slotIndex: number) => void;
    onViewChange: (view: 'arena' | 'class-builder') => void;
}) {
    
    return (
        <Tabs defaultValue="arsenal" className="w-full flex-grow flex flex-col min-h-0">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="arsenal">Arsenal</TabsTrigger>
                <TabsTrigger value="spellbook">Grimorio</TabsTrigger>
            </TabsList>
            <TabsContent value="arsenal" className="flex-grow min-h-0 mt-4">
                 <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 h-full">
                    <EquippedSkills personaje={personaje} onEquip={onEquipSkill} onUnequip={onUnequipSkill} />
                    <PassiveSkillsPanel personaje={personaje} />
                </div>
            </TabsContent>
            <TabsContent value="spellbook" className="flex-grow min-h-0 mt-4 flex flex-col">
                 <Spellbook 
                    personaje={personaje} 
                    equipmentBonuses={equipmentBonuses}
                    onLearn={onLearnSkill} 
                    onUpgrade={onUpgradeSkill}
                    onDowngrade={onDowngradeSkill}
                    onForget={onForgetSkill}
                 />
            </TabsContent>
        </Tabs>
    );
}
