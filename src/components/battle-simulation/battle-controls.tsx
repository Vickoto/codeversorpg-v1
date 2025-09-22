/**
 * @fileOverview El Panel de Controles de Batalla (v9.0).
 * Se corrige el layout para que los botones se adapten al tamaño de la consola.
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
            <div className='w-full h-full flex-grow bg-black/50 rounded-md p-2 relative'>
                 <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-6 w-6 z-10" onClick={onBackToMain}>
                    <X className="h-4 w-4" />
                </Button>
                <ScrollArea className="h-full pr-2">
                    <div className='flex flex-wrap gap-2 justify-center'>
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
            <div className='w-full h-full flex-grow bg-black/50 rounded-md p-2 relative'>
                 <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-6 w-6 z-10" onClick={onBackToMain}>
                    <X className="h-4 w-4" />
                </Button>
                 <ScrollArea className="h-full pr-2">
                    <div className='flex flex-wrap gap-2 justify-center'>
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
        <div className='w-full md:w-auto md:flex-shrink-0'>
            <div className='flex flex-row flex-wrap md:flex-col gap-1'>
                <Button className="flex-grow md:w-full md:justify-start" variant="ghost" onClick={() => onSkillSelect('skill-novice-first-steps')}>
                    <Swords /> <span className="hidden md:inline ml-2">Ataque Básico</span>
                </Button>
                <Button className="flex-grow md:w-full md:justify-start" variant="ghost" onClick={onShowSkills}>
                    <Sparkles /> <span className="hidden md:inline ml-2">Habilidades</span>
                </Button>
                 <Button className="flex-grow md:w-full md:justify-start" variant="ghost" onClick={onShowItems}>
                    <Package /> <span className="hidden md:inline ml-2">Objetos</span>
                </Button>
                <Button className="flex-grow md:w-full md:justify-start" variant="ghost" onClick={onFlee}>
                    <DoorOpen /> <span className="hidden md:inline ml-2">Huir</span>
                </Button>
            </div>
        </div>
    );
}