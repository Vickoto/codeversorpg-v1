/**
 * @fileOverview El Panel de Controles de Batalla (v7.0).
 * La altura se fija a 32 unidades en móviles, lo que puede causar problemas
 * con listas de habilidades largas.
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
            <div className='w-full h-full md:flex-grow bg-black/50 rounded-md p-2 relative'>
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
            <div className='w-full h-full md:flex-grow bg-black/50 rounded-md p-2 relative'>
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
        <div className='w-full md:w-48 space-y-1 md:shrink-0'>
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
