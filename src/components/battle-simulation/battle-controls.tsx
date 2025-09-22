/**
 * @fileOverview El Panel de Controles de Batalla (v8.0).
 * Se elimina la altura fija en móviles para que el contenedor de habilidades
 * se expanda correctamente y se ocultan los textos en los botones principales
 * para una UI más limpia en pantallas pequeñas.
 */
'use client';

import type { Personaje, Habilidad, InventoryItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Swords, Zap, Shield, Sparkles, X, DoorOpen, Package } from 'lucide-react';
import { ALL_SKILLS } from '@/lib/data/skills';
import { ScrollArea } from '../ui/scroll-area';

const ALL_SKILLS_MAP = ALL_SKILLS.reduce((acc, skill) => {
    acc[skill.id] = skill;
    return acc;
}, {} as Record<string, Habilidad>);


type BattleControlsProps = {
    personaje: Personaje | null;
    onSkillSelect: (skillId: string) => void;
    onItemSelect: (item: InventoryItem) => void;
    onFlee: () => void;
    onShowSkills: () => void;
    onShowItems: () => void;
    onBackToMain: () => void;
    currentView: 'main' | 'skills' | 'items' | 'targeting';
};


export function BattleControls({ personaje, onSkillSelect, onItemSelect, onFlee, onShowSkills, onShowItems, onBackToMain, currentView }: BattleControlsProps) {
    if (currentView === 'skills') {
        return (
            <div className='flex-grow bg-black/50 rounded-md p-2 relative flex flex-col min-h-0'>
                 <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-6 w-6 z-10" onClick={onBackToMain}>
                    <X className="h-4 w-4" />
                </Button>
                <ScrollArea className="flex-grow">
                    <div className='flex flex-wrap gap-2 pr-2 justify-center'>
                        {personaje?.habilidadesEquipadas.map((learnedSkill, index) => {
                            if (!learnedSkill) return null;

                            const skillInfo = ALL_SKILLS_MAP[learnedSkill.habilidadId];
                            if (!skillInfo) return null;

                            return (
                                <Button key={skillInfo.id} className="w-auto justify-start" variant="ghost" onClick={() => onSkillSelect(skillInfo.id)}>
                                    <Zap className="mr-2" /> {skillInfo.nombre}
                                </Button>
                            )
                        })}
                         {personaje?.habilidadesEquipadas.filter(Boolean).length === 0 && (
                            <p className='text-sm text-muted-foreground p-4 text-center w-full'>No tienes habilidades equipadas.</p>
                         )}
                    </div>
                </ScrollArea>
            </div>
        )
    }
    
    if (currentView === 'items') {
        return (
            <div className='flex-grow bg-black/50 rounded-md p-2 relative flex flex-col min-h-0'>
                 <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-6 w-6 z-10" onClick={onBackToMain}>
                    <X className="h-4 w-4" />
                </Button>
                 <ScrollArea className="flex-grow">
                    <div className='flex flex-wrap gap-2 pr-2 justify-center'>
                        {(personaje?.inventario.consumibles.filter(c => c.cantidad > 0) || []).map((item, index) => {
                             return (
                                <Button key={item.id} className="w-auto justify-start" variant="ghost" onClick={() => onItemSelect(item)}>
                                    <Package className="mr-2" /> {item.nombre} (x{item.cantidad})
                                </Button>
                             )
                        })}
                         {personaje?.inventario.consumibles.filter(c => c.cantidad > 0).length === 0 && (
                            <p className='text-sm text-muted-foreground p-4 text-center w-full'>Bolsa de consumibles vacía.</p>
                         )}
                    </div>
                </ScrollArea>
            </div>
        )
    }

    return (
        <div className='w-full md:w-48 space-y-1 md:shrink-0 flex flex-row md:flex-col flex-wrap justify-center gap-1'>
             <Button className="flex-grow md:flex-grow-0 md:w-full justify-center md:justify-start" variant="ghost" onClick={() => onSkillSelect('skill-novice-first-steps')}>
                <Swords /> <span className="hidden md:inline">Ataque Básico</span>
            </Button>
            <Button className="flex-grow md:flex-grow-0 md:w-full justify-center md:justify-start" variant="ghost" onClick={onShowSkills}>
                <Sparkles /> <span className="hidden md:inline">Habilidades</span>
            </Button>
             <Button className="flex-grow md:flex-grow-0 md:w-full justify-center md:justify-start" variant="ghost" onClick={onShowItems}>
                <Package /> <span className="hidden md:inline">Objetos</span>
            </Button>
            <Button className="flex-grow md:flex-grow-0 md:w-full justify-center md:justify-start" variant="ghost" onClick={onFlee}>
                <DoorOpen /> <span className="hidden md:inline">Huir</span>
            </Button>
        </div>
    );
}
