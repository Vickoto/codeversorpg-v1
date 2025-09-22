/**
 * @fileOverview El Panel de Controles de Batalla (v5.0).
 * Re-forjado para que los botones se reorganicen en espacios pequeños.
 */
'use client';

import type { Personaje, Habilidad, HabilidadAprendida } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Swords, Zap, Shield, Sparkles, X, DoorOpen } from 'lucide-react';
import { ALL_SKILLS } from '@/lib/data/skills';

const ALL_SKILLS_MAP = ALL_SKILLS.reduce((acc, skill) => {
    acc[skill.id] = skill;
    return acc;
}, {} as Record<string, Habilidad>);


type BattleControlsProps = {
    personaje: Personaje | null;
    onSkillSelect: (skillId: string) => void;
    onFlee: () => void;
    onShowSkills: () => void;
    onBackToMain: () => void;
    currentView: 'main' | 'skills' | 'targeting';
};


export function BattleControls({ personaje, onSkillSelect, onFlee, onShowSkills, onBackToMain, currentView }: BattleControlsProps) {
    if (currentView === 'skills') {
        return (
            <div className='flex-grow bg-black/20 rounded-md p-2 relative'>
                 <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-6 w-6 z-10" onClick={onBackToMain}>
                    <X className="h-4 w-4" />
                </Button>
                <div className='flex flex-wrap gap-2'>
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
            <Button className="w-full justify-start" variant="ghost" disabled>
                <Shield className="mr-2" /> Defender
            </Button>
            <Button className="w-full justify-start" variant="ghost" onClick={onFlee}>
                <DoorOpen className="mr-2" /> Huir
            </Button>
        </div>
    );
}
