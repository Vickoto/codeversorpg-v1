/**
 * @fileOverview La Academia de Habilidades (v3.2 - La Forja Completa).
 * Se corrige la importación de CardFooter para evitar el error de referencia.
 */
'use client';

import type { Personaje, Habilidad, HabilidadAprendida } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Zap, CircleOff, GraduationCap, Minus, Plus, Trash2 } from 'lucide-react';
import { ALL_SKILLS_MAP } from '@/lib/data/test/skills';
import { ScrollArea } from './ui/scroll-area';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from './ui/card';
import { Badge } from './ui/badge';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from './ui/tooltip';
import { attributeIcons } from '@/lib/icons';
import { Separator } from './ui/separator';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter as DialogFooterComponent } from './ui/dialog';

type SkillCardProps = {
    skill: Habilidad;
    learned: HabilidadAprendida | undefined;
    onEquip?: (skill: HabilidadAprendida) => void;
    isEquipped?: boolean;
    onLearn?: (skill: Habilidad, level: number) => void;
    onUpgrade?: (skillId: string) => void;
    onDowngrade?: (skillId: string) => void;
    onForget?: (skillId: string, level: number) => void;
    isLearnable: boolean;
    learnCost: number;
    jobPoints: number;
    calculateSkillDamage: (skill: Habilidad, learned: HabilidadAprendida) => {min: number, max: number};
};

const SkillCardComponent = ({ skill, learned, onEquip, isEquipped, onLearn, onUpgrade, onDowngrade, onForget, isLearnable, learnCost, jobPoints, calculateSkillDamage }: SkillCardProps) => {
    
    const damage = learned ? calculateSkillDamage(skill, learned) : null;

    if (!isLearnable && !learned) return null;

    return (
        <Card className={`bg-background/50 flex flex-col ${!learned ? 'border-dashed' : ''} ${isEquipped ? 'opacity-50' : ''}`}>
            <CardHeader className='pb-2'>
                <div className='flex justify-between items-start'>
                    <div>
                        <CardTitle className="text-base">{skill.nombre}</CardTitle>
                        <CardDescription className="text-xs">{skill.tipo}</CardDescription>
                    </div>
                     <div className='flex items-center gap-1'>
                        {skill.escalaCon?.map(e => (
                             <TooltipProvider key={e.atributo}>
                                <Tooltip>
                                    <TooltipTrigger>
                                        <Badge variant="outline" className="p-1">{attributeIcons[e.atributo as keyof typeof attributeIcons]}</Badge>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>Escala con {e.atributo}</p>
                                    </TooltipContent>
                                </Tooltip>
                             </TooltipProvider>
                        ))}
                    </div>
                </div>
            </CardHeader>
            <CardContent className="text-sm flex-grow">
                <p>{skill.descripcion}</p>
                {damage && <p className='font-bold mt-2 text-primary'>Poder Actual: {damage.min}-{damage.max}</p>}
                 {learned && skill.maestria && (
                    <div className='mt-2 text-xs'>
                        <p>Nivel de Maestría: {learned.nivelMaestria}/{skill.maestria.efectosPorNivel.valor.length}</p>
                    </div>
                )}
            </CardContent>
            <CardFooter className='flex flex-col gap-2 !p-3'>
                {learned ? (
                    <>
                        {skill.tipo !== 'Pasiva' && (
                             <Button size="sm" className="w-full" onClick={() => onEquip?.(learned)} disabled={isEquipped}>
                                {isEquipped ? 'Equipada' : 'Equipar'}
                            </Button>
                        )}
                        <div className="grid grid-cols-3 gap-1 w-full">
                            <Button size="icon" variant="outline" className="h-8" onClick={() => onUpgrade?.(skill.id)} disabled={(learned.nivelMaestria >= skill.maestria.efectosPorNivel.valor.length) || (jobPoints < (skill.maestria.costeMejora[learned.nivelMaestria - 1] || 999))}>
                                <Plus/>
                            </Button>
                             <Button size="icon" variant="outline" className="h-8" onClick={() => onDowngrade?.(skill.id)} disabled={learned.nivelMaestria <= 1}>
                                <Minus/>
                            </Button>
                             <Dialog>
                                <DialogTrigger asChild>
                                    <Button size="icon" variant="destructive" className="h-8"><Trash2/></Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>¿Olvidar "{skill.nombre}"?</DialogTitle>
                                        <DialogDescription>
                                            Perderás la habilidad y recuperarás los Puntos de Job invertidos en sus mejoras. Si era una habilidad de elección, volverá a estar disponible para aprender (con coste).
                                        </DialogDescription>
                                    </DialogHeader>
                                    <DialogFooterComponent>
                                        <Button variant="destructive" onClick={() => onForget?.(skill.id, skill.nivelRequerido)}>Confirmar Olvido</Button>
                                    </DialogFooterComponent>
                                </DialogContent>
                            </Dialog>
                        </div>
                    </>
                ) : (
                    <Button size="sm" className="w-full" onClick={() => onLearn?.(skill, skill.nivelRequerido)} disabled={jobPoints < learnCost}>
                        Aprender ({learnCost} PJ)
                    </Button>
                )}
            </CardFooter>
        </Card>
    )
}

export function SkillAcademy({ personaje, onEquipSkill, onUnequipSkill, onLearnSkill, onUpgradeSkill, onDowngradeSkill, onForgetSkill, skillChoices, getLearnCost, calculateSkillDamage }: { 
    personaje: Personaje, 
    onEquipSkill: (skill: HabilidadAprendida) => void, 
    onUnequipSkill: (slotIndex: number) => void,
    onLearnSkill: (skill: Habilidad, level: number) => void,
    onUpgradeSkill: (skillId: string, amount: number) => void,
    onDowngradeSkill: (skillId: string) => void,
    onForgetSkill: (skillId: string, level: number) => void,
    skillChoices: [string, Habilidad[]][],
    getLearnCost: (skill: Habilidad, level: number) => number,
    calculateSkillDamage: (skill: Habilidad, learned: HabilidadAprendida) => {min: number, max: number},
 }) {

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Columna Izquierda: Arsenal */}
            <div className="lg:col-span-4">
                <Card className="bg-black/30 sticky top-4">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Zap /> Arsenal Activo
                        </CardTitle>
                        <CardDescription>Puntos de Job: {personaje.job.puntosJob}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {[...Array(5)].map((_, index) => {
                            const equippedSkill = personaje.habilidadesEquipadas[index];
                            const skillInfo = equippedSkill ? ALL_SKILLS_MAP[equippedSkill.habilidadId] : null;

                            return (
                                <div key={`slot-${index}`} className="flex justify-between items-center p-3 rounded-lg bg-background/50 min-h-[72px]">
                                    <div className='flex items-center gap-3'>
                                        <div className='flex items-center justify-center size-8 rounded-md bg-secondary text-primary font-bold text-lg'>
                                            {index + 1}
                                        </div>
                                        <div>
                                            <p className="font-semibold">{skillInfo ? skillInfo.nombre : 'Ranura Vacía'}</p>
                                            {skillInfo && (
                                                <p className="text-xs text-muted-foreground">
                                                    Nivel {equippedSkill?.nivelMaestria || 1}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    {equippedSkill && (
                                        <Button variant="ghost" size="sm" onClick={() => onUnequipSkill(index)}>
                                            <CircleOff />
                                        </Button>
                                    )}
                                </div>
                            );
                        })}
                    </CardContent>
                </Card>
            </div>

            {/* Columna Derecha: Grimorio */}
            <div className="lg:col-span-8">
                <Card className="bg-black/30">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <GraduationCap /> Grimorio del {personaje.clase}
                        </CardTitle>
                         <CardDescription>Aprende, mejora y gestiona tus habilidades.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ScrollArea className="h-[42rem] pr-4">
                             <div className="space-y-6">
                                {skillChoices.map(([level, skills]) => (
                                    <div key={level}>
                                        <h3 className="font-bold text-primary mb-2 text-lg">Nivel de Job {level}</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {skills.map(skill => (
                                                <SkillCardComponent
                                                    key={skill.id}
                                                    skill={skill}
                                                    learned={personaje.habilidadesAprendidas.find(h => h.habilidadId === skill.id)}
                                                    onEquip={onEquipSkill}
                                                    isEquipped={personaje.habilidadesEquipadas.some(s => s?.habilidadId === skill.id)}
                                                    onLearn={onLearnSkill}
                                                    onUpgrade={(id) => onUpgradeSkill(id, 1)}
                                                    onDowngrade={onDowngradeSkill}
                                                    onForget={onForgetSkill}
                                                    isLearnable={true}
                                                    learnCost={getLearnCost(skill, parseInt(level))}
                                                    jobPoints={personaje.job.puntosJob}
                                                    calculateSkillDamage={calculateSkillDamage}
                                                />
                                            ))}
                                        </div>
                                        <Separator className="mt-6"/>
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
