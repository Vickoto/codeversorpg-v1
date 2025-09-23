/**
 * @fileOverview La Academia de Habilidades (v3.0 - El Arsenal Interactivo).
 * La interfaz ha sido completamente re-forjada para permitir una gestión
 * clara y funcional del arsenal de habilidades y el grimorio de hechizos aprendidos.
 */
'use client';

import type { Personaje, Habilidad, HabilidadAprendida } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Zap, ShieldPlus, CircleOff, GraduationCap } from 'lucide-react';
import { ALL_SKILLS_MAP } from '@/lib/data/test/skills';
import { ScrollArea } from './ui/scroll-area';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';

type SkillAcademyProps = {
    personaje: Personaje;
    onEquipSkill: (skill: HabilidadAprendida) => void;
    onUnequipSkill: (slotIndex: number) => void;
    [key: string]: any; // Acepta otras props sin especificarlas
};

const SkillCard = ({ skill, learned, onEquip, isEquipped }: { skill: Habilidad, learned: HabilidadAprendida | undefined, onEquip: (skill: HabilidadAprendida) => void, isEquipped: boolean }) => {
    if (!learned) return null;
    return (
        <div className={`p-3 rounded-lg bg-background/50 flex flex-col gap-2 ${isEquipped ? 'opacity-50' : ''}`}>
            <div>
                <p className="font-semibold">{skill.nombre}</p>
                <p className="text-xs text-muted-foreground">{skill.tipo}</p>
            </div>
            <p className="text-sm flex-grow">{skill.descripcion}</p>
            <Button size="sm" onClick={() => onEquip(learned)} disabled={isEquipped}>
                {isEquipped ? 'Equipada' : 'Equipar'}
            </Button>
        </div>
    )
}

export function SkillAcademy({ personaje, onEquipSkill, onUnequipSkill, ...rest }: SkillAcademyProps) {
    
    const activeLearnedSkills = personaje.habilidadesAprendidas.filter(learned => {
        const skillInfo = ALL_SKILLS_MAP[learned.habilidadId];
        return skillInfo && skillInfo.tipo !== 'Pasiva';
    });

    const passiveLearnedSkills = personaje.habilidadesAprendidas.filter(learned => {
        const skillInfo = ALL_SKILLS_MAP[learned.habilidadId];
        return skillInfo && skillInfo.tipo === 'Pasiva';
    });

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Columna Izquierda: Arsenal */}
            <Card className="bg-black/30">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Zap /> Arsenal Activo
                    </CardTitle>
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
                                    <Button variant="destructive" size="sm" onClick={() => onUnequipSkill(index)}>
                                        <CircleOff className="mr-2" />
                                        Desequipar
                                    </Button>
                                )}
                            </div>
                        );
                    })}
                </CardContent>
            </Card>

            {/* Columna Derecha: Grimorio */}
            <Card className="bg-black/30">
                 <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <GraduationCap /> Grimorio de Habilidades
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ScrollArea className="h-96 pr-4">
                        <div className="space-y-4">
                             <div>
                                <h3 className="font-bold text-primary mb-2">Habilidades Activas</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {activeLearnedSkills.length > 0 ? activeLearnedSkills.map(learned => {
                                    const skillInfo = ALL_SKILLS_MAP[learned.habilidadId];
                                    const isEquipped = personaje.habilidadesEquipadas.some(s => s?.habilidadId === learned.habilidadId);
                                    if (!skillInfo) return null;
                                    return <SkillCard key={skillInfo.id} skill={skillInfo} learned={learned} onEquip={onEquipSkill} isEquipped={isEquipped} />
                                }) : <p className="text-sm text-muted-foreground md:col-span-2 text-center">No has aprendido habilidades activas.</p>}
                                </div>
                            </div>
                            <div>
                                <h3 className="font-bold text-primary mb-2 mt-4">Habilidades Pasivas</h3>
                                <div className="space-y-2">
                                {passiveLearnedSkills.length > 0 ? passiveLearnedSkills.map(learned => {
                                    const skillInfo = ALL_SKILLS_MAP[learned.habilidadId];
                                     if (!skillInfo) return null;
                                    return (
                                         <div key={skillInfo.id} className="p-3 rounded-lg bg-background/50 flex flex-col gap-2 opacity-70">
                                            <p className="font-semibold">{skillInfo.nombre}</p>
                                            <p className="text-sm flex-grow">{skillInfo.descripcion}</p>
                                            <Badge variant="secondary" className='w-fit'>Pasiva Activa</Badge>
                                        </div>
                                    )
                                }) : <p className="text-sm text-muted-foreground text-center">No has aprendido habilidades pasivas.</p>}
                                </div>
                            </div>
                        </div>
                    </ScrollArea>
                </CardContent>
            </Card>
        </div>
    );
}
