/**
 * @fileOverview La Academia de Habilidades (v2.0 - Arsenal Forjado).
 * Reconstruido para mostrar el "Arsenal de Habilidades" con un acordeón que
 * separa las habilidades activas de las pasivas en pestañas, según la directiva del Arquitecto.
 */
'use client';

import type { Personaje, Habilidad, HabilidadAprendida } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { CircleOff, Zap, ShieldPlus } from 'lucide-react';
import { ALL_SKILLS_MAP } from '@/lib/data/test/skills';
import { ScrollArea } from './ui/scroll-area';

type SkillAcademyProps = {
    personaje: Personaje;
    onUnequipSkill: (slotIndex: number) => void;
    // Las demás props se añadirán a medida que construyamos el Grimorio.
};

export function SkillAcademy({ personaje, onUnequipSkill }: SkillAcademyProps) {
    
    const ActiveSkillsPanel = () => (
        <div className="space-y-3">
            {[...Array(5)].map((_, index) => {
                const equippedSkill = personaje.habilidadesEquipadas[index];
                const skillInfo = equippedSkill ? ALL_SKILLS_MAP[equippedSkill.habilidadId] : null;

                return (
                    <div key={`slot-${index}`} className="flex justify-between items-center p-3 rounded-lg bg-background/50">
                        <div className='flex items-center gap-3'>
                            <div className='flex items-center justify-center size-8 rounded-md bg-secondary text-primary font-bold text-lg'>
                                {index + 1}
                            </div>
                            <div>
                                <p className="font-semibold">{skillInfo ? skillInfo.nombre : 'Ranura Vacía'}</p>
                                {skillInfo && (
                                    <p className="text-xs text-muted-foreground">
                                        Nivel de Maestría: {equippedSkill?.nivelMaestria || 1}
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
        </div>
    );
    
    const PassiveSkillsPanel = () => (
         <ScrollArea className="h-64 pr-4">
            <div className="space-y-3">
                {personaje.habilidadesPasivasEquipadas.length > 0 ? (
                    personaje.habilidadesPasivasEquipadas.map(passive => {
                        const skillInfo = ALL_SKILLS_MAP[passive.habilidadId];
                        if (!skillInfo) return null;
                        
                        return (
                            <div key={passive.habilidadId} className="flex justify-between items-center p-3 rounded-lg bg-background/50">
                                <div>
                                    <p className="font-semibold">{skillInfo.nombre}</p>
                                    <p className="text-xs text-muted-foreground">
                                        Nivel de Maestría: {passive.nivelMaestria}
                                    </p>
                                </div>
                                <div className='text-sm text-green-400'>
                                    Activa
                                </div>
                            </div>
                        )
                    })
                ) : (
                    <div className="text-center text-muted-foreground py-10">
                        No tienes habilidades pasivas activas.
                    </div>
                )}
            </div>
        </ScrollArea>
    );

    return (
        <Card className="bg-black/20 backdrop-blur-sm border-white/10">
             <Accordion type="multiple" defaultValue={['arsenal']} className="w-full">
                <AccordionItem value="arsenal" className="border-b-0 px-4">
                    <AccordionTrigger className="text-xl font-semibold">Arsenal de Habilidades</AccordionTrigger>
                    <AccordionContent>
                        <Tabs defaultValue="activas" className="w-full pt-2">
                            <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger value="activas"><Zap className="mr-2" />Activas</TabsTrigger>
                                <TabsTrigger value="pasivas"><ShieldPlus className="mr-2" />Pasivas</TabsTrigger>
                            </TabsList>
                            <TabsContent value="activas" className="mt-4">
                                <ActiveSkillsPanel />
                            </TabsContent>
                            <TabsContent value="pasivas" className="mt-4">
                                <PassiveSkillsPanel />
                            </TabsContent>
                        </Tabs>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </Card>
    );
}