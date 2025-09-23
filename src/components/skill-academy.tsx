/**
 * @fileOverview La Academia de Habilidades (v6.0 - La Restauración Final).
 * El componente se reconstruye para mostrar correctamente el poder de la habilidad,
 * costes y maestría, restaurando la lógica y el flujo de datos perdidos.
 */
'use client';

import type { Personaje, Habilidad, HabilidadAprendida } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { GraduationCap, Minus, Plus, Trash2 } from 'lucide-react';
import { ALL_SKILLS_MAP, ALL_SKILL_CHOICES } from '@/lib/data/test/skills';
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
    onLearn?: (skill: Habilidad, level: number | string) => void;
    onUpgrade?: (skillId: string, amount: number) => void;
    onDowngrade?: (skillId: string) => void;
    onForget?: (skillId: string, level: number | string) => void;
    isLearnable: boolean;
    learnCost: number;
    jobPoints: number;
    personaje: Personaje;
    totalAttributes: Record<keyof Personaje['atributos'], number>;
    calculateSkillDamage: (personaje: Personaje, skill: Habilidad, learned: HabilidadAprendida, totalAttributes: any) => {min: number, max: number};
};

const SkillCardComponent = ({ skill, learned, onLearn, onUpgrade, onDowngrade, onForget, isLearnable, learnCost, jobPoints, personaje, totalAttributes, calculateSkillDamage }: SkillCardProps) => {
    
    const damage = learned ? calculateSkillDamage(personaje, skill, learned, totalAttributes) : null;
    const maestriaMax = skill.maestria.efectosPorNivel.valor?.length || 1;

    if (!isLearnable && !learned) return null;

    return (
        <Card className={`bg-background/50 flex flex-col ${!learned ? 'border-dashed' : ''}`}>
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
            <CardContent className="text-sm flex-grow space-y-2">
                <p>{skill.descripcion}</p>
                 {(skill.costeEnergia || skill.costeMana) && (
                    <p className='font-semibold text-xs'>Coste: {skill.costeEnergia || skill.costeMana} {skill.costeEnergia ? 'Energía' : 'Maná'}</p>
                 )}
                {damage && <p className='font-bold mt-2 text-primary'>Poder Actual: {damage.min}-{damage.max}</p>}
                 {learned && skill.maestria && (
                    <div className='mt-2 text-xs text-muted-foreground'>
                        <p>Nivel de Maestría: {learned.nivelMaestria}/{maestriaMax}</p>
                    </div>
                )}
            </CardContent>
            <CardFooter className='flex flex-col gap-2 !p-3'>
                {learned ? (
                    <div className="grid grid-cols-3 gap-1 w-full">
                        <Button size="icon" variant="outline" className="h-8" onClick={() => onUpgrade?.(skill.id, 1)} disabled={(learned.nivelMaestria >= maestriaMax) || (jobPoints < (skill.maestria.costeMejora[learned.nivelMaestria - 1] || 999))}>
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
                ) : (
                    <Button size="sm" className="w-full" onClick={() => onLearn?.(skill, skill.nivelRequerido)} disabled={jobPoints < learnCost}>
                        Aprender ({learnCost} PJ)
                    </Button>
                )}
            </CardFooter>
        </Card>
    )
}

export function SkillAcademy({ personaje, onLearnSkill, onUpgradeSkill, onDowngradeSkill, onForgetSkill, calculateSkillDamage, totalAttributes }: { 
    personaje: Personaje, 
    totalAttributes: Record<keyof Personaje['atributos'], number>,
    onLearnSkill: (skill: Habilidad, level: number | string) => void,
    onUpgradeSkill: (skillId: string, amount: number) => void,
    onDowngradeSkill: (skillId: string) => void,
    onForgetSkill: (skillId: string, level: number | string) => void,
    calculateSkillDamage: (personaje: Personaje, skill: Habilidad, learned: HabilidadAprendida, totalAttributes: any) => {min: number, max: number},
 }) {
    
    const classSkillChoices = ALL_SKILL_CHOICES[personaje.clase as keyof typeof ALL_SKILL_CHOICES] || {};
    const skillTiers = Object.entries(classSkillChoices);

    const getLearnCost = (skill: Habilidad, level: string | number) => {
        const tierSkills = classSkillChoices[level as number] || [];
        const hasLearnedFromTier = tierSkills.some(s => personaje.habilidadesAprendidas.some((learned: HabilidadAprendida) => learned.habilidadId === s.id));
        const levelNum = typeof level === 'string' ? parseInt(level, 10) : level;
        
        if (!hasLearnedFromTier) return 0;
        if ((levelNum === 5 && personaje.clase === 'Novato') || (levelNum === 10 && personaje.clase !== 'Novato') || (levelNum === 20 && personaje.clase !== 'Novato')) {
            if (personaje.clase === 'Novato') return 5;
            if (levelNum === 10) return 10;
            if (levelNum === 20) return 20;
        }
        return 1;
    };


    return (
         <Card className="bg-black/30">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <GraduationCap /> Grimorio del {personaje.clase}
                </CardTitle>
                 <CardDescription>Puntos de Job Disponibles: {personaje.job.puntosJob}</CardDescription>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-[42rem] pr-4">
                     <div className="space-y-6">
                        {skillTiers.map(([level, skills]) => (
                            <div key={level}>
                                <h3 className="font-bold text-primary mb-2 text-lg">Nivel de Job {level}</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {skills.map(skill => (
                                        <SkillCardComponent
                                            key={skill.id}
                                            skill={skill}
                                            learned={personaje.habilidadesAprendidas.find(h => h.habilidadId === skill.id)}
                                            onLearn={onLearnSkill}
                                            onUpgrade={onUpgradeSkill}
                                            onDowngrade={onDowngradeSkill}
                                            onForget={onForgetSkill}
                                            isLearnable={true}
                                            learnCost={getLearnCost(skill, parseInt(level))}
                                            jobPoints={personaje.job.puntosJob}
                                            personaje={personaje}
                                            totalAttributes={totalAttributes}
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
    );
}