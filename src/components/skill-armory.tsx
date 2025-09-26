/**
 * @fileOverview El Grimorio del Alma (v2.0 - El Tomo Compacto).
 * Reconstruido desde cero para ser un grimorio de habilidades aprendidas con una
 * interfaz de detalles adaptable (Popover/Dialog) para máxima claridad y accesibilidad.
 */
'use client';

import type { Personaje, Habilidad, HabilidadAprendida } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Swords, BookOpen, CircleOff, HelpCircle } from 'lucide-react';
import { ALL_SKILLS_MAP } from '@/lib/data/test/skills';
import { ScrollArea } from './ui/scroll-area';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { useIsMobile } from '@/hooks/use-mobile';
import React from 'react';

const SkillDetailsContent = ({ skill }: { skill: Habilidad }) => (
    <div className="space-y-3 p-4">
        <h4 className="font-bold text-lg text-primary">{skill.nombre}</h4>
        <p className="text-sm text-muted-foreground">{skill.descripcion}</p>
        <Separator />
        <div className="text-xs space-y-1">
            {skill.escalaCon && skill.escalaCon.length > 0 && (
                <p><strong>Escala con:</strong> {skill.escalaCon.map(s => `${s.atributo} (x${s.modificador})`).join(', ')}</p>
            )}
            <p><strong>Coste:</strong> {skill.costeMana ? `${skill.costeMana} Maná` : skill.costeEnergia ? `${skill.costeEnergia} Energía` : skill.reutilizacionEnTurnos ? `${skill.reutilizacionEnTurnos} Turnos` : 'N/A'}</p>
        </div>
    </div>
);


const SkillGlossaryItem = ({ skill, onEquip, isEquipped }: { skill: HabilidadAprendida, onEquip: (skill: HabilidadAprendida) => void, isEquipped: boolean }) => {
    const isMobile = useIsMobile();
    const skillDef = ALL_SKILLS_MAP[skill.habilidadId];
    if (!skillDef) return null;

    const DetailProvider = isMobile ? Dialog : Popover;
    const DetailTrigger = isMobile ? DialogTrigger : PopoverTrigger;
    const DetailContent = isMobile ? DialogContent : PopoverContent;

    return (
        <div className={`flex items-center justify-between p-2 rounded-md bg-background/50 ${isEquipped ? 'opacity-50' : ''}`}>
            <p className="font-semibold">{skillDef.nombre} <span className="text-xs text-muted-foreground"> (Nv. {skill.nivelMaestria})</span></p>
            <div className="flex items-center gap-2">
                <DetailProvider>
                    <DetailTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-7 w-7"><HelpCircle /></Button>
                    </DetailTrigger>
                    <DetailContent>
                        <SkillDetailsContent skill={skillDef} />
                    </DetailContent>
                </DetailProvider>
                <Button size="sm" onClick={() => onEquip(skill)} disabled={isEquipped}>
                    Equipar
                </Button>
            </div>
        </div>
    );
};

export function SkillArmory({ personaje, onEquipSkill, onUnequipSkill }: {
    personaje: Personaje,
    onEquipSkill: (skill: HabilidadAprendida, type: 'active' | 'passive') => void,
    onUnequipSkill: (type: 'active' | 'passive') => void,
}) {
    const learnedActiveSkills = personaje.habilidadesAprendidas.filter(learned => {
        const skillDef = ALL_SKILLS_MAP[learned.habilidadId];
        return skillDef && skillDef.tipo !== 'Pasiva' && !skillDef.esUltimate;
    });

    const learnedUltimateActives = personaje.habilidadesAprendidas.filter(learned => {
        const skillDef = ALL_SKILLS_MAP[learned.habilidadId];
        return skillDef && skillDef.tipo === 'Ultimate' && !skillDef.esUltimate;
    });
    
    const learnedUltimatePassives = personaje.habilidadesAprendidas.filter(learned => {
        const skillDef = ALL_SKILLS_MAP[learned.habilidadId];
        return skillDef && skillDef.esUltimate === true;
    });

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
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
                            <h4 className="font-bold text-sm text-primary mb-2">Ultimate Activa</h4>
                             <div className="flex justify-between items-center p-3 rounded-lg bg-background/50 min-h-[72px]">
                                {personaje.ultimateActivaEquipada ? (
                                    <>
                                        <p className="font-semibold">{ALL_SKILLS_MAP[personaje.ultimateActivaEquipada.habilidadId]?.nombre}</p>
                                        <Button variant="ghost" size="sm" onClick={() => onUnequipSkill('active')}>
                                            <CircleOff />
                                        </Button>
                                    </>
                                ) : <p className="text-sm text-muted-foreground">Sin Ultimate activa.</p>}
                            </div>
                        </div>
                        <div>
                            <h4 className="font-bold text-sm text-primary mb-2">Ultimate Pasiva</h4>
                              <div className="flex justify-between items-center p-3 rounded-lg bg-background/50 min-h-[72px]">
                                {personaje.ultimatePasivaEquipada ? (
                                    <>
                                        <p className="font-semibold">{ALL_SKILLS_MAP[personaje.ultimatePasivaEquipada.habilidadId]?.nombre}</p>
                                        <Button variant="ghost" size="sm" onClick={() => onUnequipSkill('passive')}>
                                            <CircleOff />
                                        </Button>
                                    </>
                                ) : <p className="text-sm text-muted-foreground">Sin Ultimate pasiva.</p>}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
            
            <div className="lg:col-span-8">
                <Card className="bg-black/30">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BookOpen /> Grimorio del Alma
                        </CardTitle>
                         <CardDescription>Todas las habilidades que has dominado. Equipa tus Ultimates.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ScrollArea className="h-[42rem] pr-4">
                             <div className="space-y-6">
                                <div>
                                    <h3 className="font-semibold text-lg text-primary mb-2">Habilidades Activas</h3>
                                     <div className="space-y-2">
                                        {learnedActiveSkills.length > 0 ? learnedActiveSkills.map(skill => (
                                            <div key={skill.habilidadId} className="flex items-center justify-between p-2 rounded-md bg-background/50">
                                                 <p className="font-semibold">{ALL_SKILLS_MAP[skill.habilidadId]?.nombre} <span className="text-xs text-muted-foreground">(Nv. {skill.nivelMaestria})</span></p>
                                            </div>
                                        )) : <p className="text-sm text-muted-foreground">No has aprendido habilidades activas.</p>}
                                    </div>
                                </div>
                                <Separator />
                                <div>
                                    <h3 className="font-semibold text-lg text-primary mb-2">Habilidades Ultimate Activas</h3>
                                     <div className="space-y-2">
                                        {learnedUltimateActives.length > 0 ? learnedUltimateActives.map(skill => (
                                           <SkillGlossaryItem 
                                               key={skill.habilidadId} 
                                               skill={skill} 
                                               onEquip={(s) => onEquipSkill(s, 'active')}
                                               isEquipped={personaje.ultimateActivaEquipada?.habilidadId === skill.habilidadId}
                                           />
                                        )) : <p className="text-sm text-muted-foreground">No has aprendido Ultimates activas.</p>}
                                    </div>
                                </div>
                                 <Separator />
                                 <div>
                                    <h3 className="font-semibold text-lg text-primary mb-2">Habilidades Ultimate Pasivas</h3>
                                     <div className="space-y-2">
                                        {learnedUltimatePassives.length > 0 ? learnedUltimatePassives.map(skill => (
                                           <SkillGlossaryItem 
                                               key={skill.habilidadId} 
                                               skill={skill} 
                                               onEquip={(s) => onEquipSkill(s, 'passive')}
                                               isEquipped={personaje.ultimatePasivaEquipada?.habilidadId === skill.habilidadId}
                                           />
                                        )) : <p className="text-sm text-muted-foreground">No has aprendido Ultimates pasivas.</p>}
                                    </div>
                                </div>
                             </div>
                        </ScrollArea>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
