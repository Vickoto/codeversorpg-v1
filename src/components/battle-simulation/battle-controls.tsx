/**
 * @fileOverview El Panel de Controles de Batalla (v6.0).
 * Se añade el botón "Objetos" y la vista de inventario de combate.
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
            <div className='flex-grow bg-black/50 rounded-md p-2 relative'>
                 <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-6 w-6 z-10" onClick={onBackToMain}>
                    <X className="h-4 w-4" />
                </Button>
                <ScrollArea className="h-full">
                    <div className='flex flex-wrap gap-2 pr-2'>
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
                    </div>
                </ScrollArea>
            </div>
        )
    }
    
    if (currentView === 'items') {
        return (
            <div className='flex-grow bg-black/50 rounded-md p-2 relative'>
                 <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-6 w-6 z-10" onClick={onBackToMain}>
                    <X className="h-4 w-4" />
                </Button>
                 <ScrollArea className="h-full">
                    <div className='flex flex-wrap gap-2 pr-2'>
                        {personaje?.inventario.consumibles.map((item, index) => {
                             if (!item || item.cantidad <= 0) return null;
                             return (
                                <Button key={item.id} className="w-auto justify-start" variant="ghost" onClick={() => onItemSelect(item)}>
                                    <Package className="mr-2" /> {item.nombre} (x{item.cantidad})
                                </Button>
                             )
                        })}
                         {personaje?.inventario.consumibles.length === 0 && (
                            <p className='text-sm text-muted-foreground p-4 text-center w-full'>Bolsa de consumibles vacía.</p>
                         )}
                    </div>
                </ScrollArea>
            </div>
        )
    }

    return (
        <div className='w-48 space-y-1 shrink-0 flex flex-col flex-wrap'>
             <Button className="w-full justify-start" variant="ghost" onClick={() => onSkillSelect('skill-novice-first-steps')}>
                <Swords className="mr-2" /> Ataque Básico
            </Button>
            <Button className="w-full justify-start" variant="ghost" onClick={onShowSkills}>
                <Sparkles className="mr-2" /> Habilidades
            </Button>
             <Button className="w-full justify-start" variant="ghost" onClick={onShowItems}>
                <Package className="mr-2" /> Objetos
            </Button>
            <Button className="w-full justify-start" variant="ghost" onClick={onFlee}>
                <DoorOpen className="mr-2" /> Huir
            </Button>
        </div>
    );
}
