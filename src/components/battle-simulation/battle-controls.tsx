/**
 * @fileOverview El Panel de Controles de Batalla (v3.0).
 * Ahora muestra dinámicamente las habilidades equipadas del personaje.
 */
'use client';

import type { Personaje, Habilidad, HabilidadAprendida } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Swords, Zap } from 'lucide-react';
import { ALL_SKILLS } from '@/lib/data/skills';

const ALL_SKILLS_MAP = ALL_SKILLS.reduce((acc, skill) => {
    acc[skill.id] = skill;
    return acc;
}, {} as Record<string, Habilidad>);


type BattleControlsProps = {
    personaje: Personaje | null;
    onSkillClick: (skillId: string) => void;
};


export function BattleControls({ personaje, onSkillClick }: BattleControlsProps) {

    return (
        <div className='w-48 space-y-1 shrink-0'>
             <Button className="w-full justify-start" variant="ghost" onClick={() => onSkillClick('skill-novice-first-steps')}>
                <Swords className="mr-2" /> Ataque Básico
            </Button>
            
            {personaje?.habilidadesEquipadas.map((learnedSkill, index) => {
                if (!learnedSkill) {
                    return <Button key={index} className="w-full justify-start" variant="ghost" disabled>Ranura {index + 1} Vacía</Button>
                }
                const skillInfo = ALL_SKILLS_MAP[learnedSkill.habilidadId];
                if (!skillInfo) {
                    return <Button key={index} className="w-full justify-start" variant="ghost" disabled>Habilidad Desconocida</Button>
                }

                return (
                     <Button key={skillInfo.id} className="w-full justify-start" variant="ghost" onClick={() => onSkillClick(skillInfo.id)}>
                        <Zap className="mr-2" /> {skillInfo.nombre}
                    </Button>
                )
            })}
        </div>
    );
}
