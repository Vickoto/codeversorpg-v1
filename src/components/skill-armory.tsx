/**
 * @fileOverview El Grimorio del Alma (v1.0).
 * Este componente es ahora un grimorio que muestra todas las habilidades aprendidas
 * y permite gestionar un "Arsenal Activo" para el combate.
 */
'use client';

import type { Personaje, Habilidad, HabilidadAprendida } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Zap, CircleOff, GraduationCap, Swords, BookOpen } from 'lucide-react';
import { ALL_SKILLS_MAP } from '@/lib/data/test/skills';
import { ScrollArea } from './ui/scroll-area';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

export function SkillArmory({ personaje, onEquipSkill, onUnequipSkill }: {
    personaje: Personaje,
    onEquipSkill: (skill: HabilidadAprendida) => void,
    onUnequipSkill: (slotIndex: number) => void,
}) {

    const learnedActiveSkills = personaje.habilidadesAprendidas.filter(learned => {
        const skillDef = ALL_SKILLS_MAP[learned.habilidadId];
        return skillDef && skillDef.tipo !== 'Pasiva';
    });

    const learnedPassiveSkills = personaje.habilidadesPasivasEquipadas.map(passive => {
        return ALL_SKILLS_MAP[passive.habilidadId];
    }).filter(Boolean);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* --- Columna Izquierda: Arsenal Activo y Pasivas --- */}
            <div className="lg:col-span-4">
                <Card className="bg-black/30 sticky top-4">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Swords /> Arsenal de Combate
                        </CardTitle>
                        <CardDescription>Tu configuración para la batalla.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <h4 className="font-bold text-sm text-primary mb-2">Habilidades Activas Equipadas</h4>
                            <div className="space-y-2">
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
                            </div>
                        </div>
                        <Separator />
                         <div>
                            <h4 className="font-bold text-sm text-primary mb-2">Talentos Pasivos Activos</h4>
                             <div className="space-y-2">
                                {learnedPassiveSkills.length > 0 ? learnedPassiveSkills.map(skillInfo => {
                                    if (!skillInfo) return null;
                                    return (
                                        <div key={skillInfo.id} className="p-2 rounded-md bg-background/50">
                                            <p className="font-semibold">{skillInfo.nombre}</p>
                                            <Badge variant="secondary" className='w-fit'>Pasiva Activa</Badge>
                                        </div>
                                    )
                                }) : <p className="text-sm text-muted-foreground text-center">No tienes talentos pasivos activos.</p>}
                             </div>
                         </div>
                    </CardContent>
                </Card>
            </div>

            {/* --- Columna Derecha: Grimorio de Habilidades Aprendidas --- */}
            <div className="lg:col-span-8">
                <Card className="bg-black/30">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BookOpen /> Grimorio del Alma
                        </CardTitle>
                         <CardDescription>Todas las habilidades activas que has dominado. Selecciónalas para añadirlas a tu arsenal.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ScrollArea className="h-[42rem] pr-4">
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {learnedActiveSkills.length > 0 ? learnedActiveSkills.map(learnedSkill => {
                                    const skill = ALL_SKILLS_MAP[learnedSkill.habilidadId];
                                    if (!skill) return null;
                                    const isEquipped = personaje.habilidadesEquipadas.some(s => s?.habilidadId === skill.id);
                                    return (
                                        <Card key={skill.id} className={`bg-background/50 flex flex-col ${isEquipped ? 'opacity-50' : ''}`}>
                                             <CardHeader className="pb-2">
                                                <CardTitle className="text-base">{skill.nombre}</CardTitle>
                                                <CardDescription className="text-xs">{skill.tipo}</CardDescription>
                                            </CardHeader>
                                            <CardContent className="text-sm flex-grow">
                                                <p>{skill.descripcion}</p>
                                            </CardContent>
                                            <CardFooter className="p-3">
                                                <Button size="sm" className="w-full" onClick={() => onEquipSkill(learnedSkill)} disabled={isEquipped}>
                                                    {isEquipped ? 'Equipada' : 'Añadir al Arsenal'}
                                                </Button>
                                            </CardFooter>
                                        </Card>
                                    );
                                }) : <p className="text-center text-muted-foreground col-span-full py-16">No has aprendido ninguna habilidad activa.</p>}
                            </div>
                        </ScrollArea>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
