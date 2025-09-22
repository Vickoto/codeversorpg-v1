/**
 * @fileOverview La Arena de Batalla (v9.0).
 * Re-forjada para gestionar el flujo de selección de habilidad anidado.
 */
'use client';

import React, { useState } from 'react';
import type { Personaje, Enemy, Habilidad, HabilidadAprendida } from '@/lib/types';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { DoorOpen, Lock, Unlock } from 'lucide-react';
import { TargetSelection } from './battle-simulation/target-selection';
import { BattleScene } from './battle-simulation/battle-scene';
import { BattleControls } from './battle-simulation/battle-controls';
import { ALL_SKILLS } from '@/lib/data/skills';

const ALL_SKILLS_MAP = ALL_SKILLS.reduce((acc, skill) => {
    acc[skill.id] = skill;
    return acc;
}, {} as Record<string, Habilidad>);


type BattleArenaProps = {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    personaje: Personaje | null;
    enemy: Enemy | null;
    onSkillExecute: (skillId: string, targets: (Personaje | Enemy)[]) => void;
    onFlee: () => void;
};

export function BattleArena({ isOpen, onOpenChange, personaje, enemy, onSkillExecute, onFlee }: BattleArenaProps) {
    const [view, setView] = useState<'main' | 'skills' | 'targeting'>('main');
    const [isDesignerMode, setIsDesignerMode] = useState(false);
    const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);

    const allies = personaje ? [personaje] : [];
    const enemies = enemy ? [enemy] : [];

    const handleSkillSelect = (skillId: string) => {
        const skill = ALL_SKILLS_MAP[skillId];
        if (!skill) return;

        setSelectedSkillId(skillId);

        if (skill.objetivo === 'Todos los Enemigos') {
            onSkillExecute(skillId, enemies);
            setView('main');
            setSelectedSkillId(null);
        } else if (skill.objetivo === 'Todos los Aliados') {
            onSkillExecute(skillId, allies);
            setView('main');
            setSelectedSkillId(null);
        } else if (skill.objetivo === 'Propio') {
             onSkillExecute(skillId, allies.filter(a => a.userId === personaje?.userId));
             setView('main');
             setSelectedSkillId(null);
        } else {
            setView('targeting');
        }
    };
    
    const handleTargetSelection = (target: Personaje | Enemy) => {
        if (selectedSkillId) {
            onSkillExecute(selectedSkillId, [target]);
        }
        setView('main');
        setSelectedSkillId(null);
    }
    
    const handleCancelSelection = () => {
        setView('main');
        setSelectedSkillId(null);
    }

    const handleCloseArena = () => {
        onOpenChange(false);
        setView('main');
        setIsDesignerMode(false);
        setSelectedSkillId(null);
    }

    const currentSkill = selectedSkillId ? ALL_SKILLS_MAP[selectedSkillId] : null;
    let availableAllies: Personaje[] = [];
    let availableEnemies: Enemy[] = [];

    if (currentSkill && view === 'targeting') {
        if (currentSkill.objetivo === 'Enemigo') {
            availableEnemies = enemies;
        }
        if (currentSkill.objetivo === 'Aliado') {
            availableAllies = allies;
        }
    }


    return (
        <Dialog open={isOpen} onOpenChange={handleCloseArena}>
            <DialogContent className="w-screen h-screen max-w-full rounded-none p-0 border-4 border-primary bg-black">
                <div className="relative w-full h-full">
                    
                    <div className="absolute top-4 right-4 z-30 flex gap-2">
                         <Button variant="ghost" size="icon" onClick={() => setIsDesignerMode(prev => !prev)}>
                            {isDesignerMode ? <Unlock className="text-green-400" /> : <Lock />}
                         </Button>
                         <Button variant="ghost" size="icon" onClick={handleCloseArena}>
                            <DoorOpen />
                        </Button>
                    </div>
                    
                    <BattleScene 
                        player={personaje} 
                        enemy={enemy} 
                        isDesignerMode={isDesignerMode} 
                    />
                    
                    <div className="absolute bottom-4 left-4 right-4 z-20">
                         <Card className="w-full max-w-4xl mx-auto bg-black/50 backdrop-blur-sm border-t-2 border-white/20 rounded-lg">
                            <CardContent className="p-2 flex gap-4 min-h-[140px]">
                                <BattleControls 
                                    personaje={personaje}
                                    onSkillSelect={handleSkillSelect}
                                    onFlee={onFlee}
                                    onShowSkills={() => setView('skills')}
                                    onBackToMain={() => setView('main')}
                                    currentView={view}
                                />
                                
                                {view === 'targeting' && (
                                     <TargetSelection 
                                        allies={availableAllies}
                                        enemies={availableEnemies}
                                        onSelect={handleTargetSelection}
                                        onCancel={handleCancelSelection}
                                    />
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
