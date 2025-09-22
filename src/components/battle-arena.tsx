/**
 * @fileOverview La Arena de Batalla (v7.0).
 * Refactorizada para gestionar el flujo completo de selección de habilidad y objetivo.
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
    onSkillExecute: (skillId: string, target: Personaje | Enemy) => void;
};

export function BattleArena({ isOpen, onOpenChange, personaje, enemy, onSkillExecute }: BattleArenaProps) {
    const [isTargeting, setIsTargeting] = useState(false);
    const [isDesignerMode, setIsDesignerMode] = useState(false);
    const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);

    const handleSkillClick = (skillId: string) => {
        const skill = ALL_SKILLS_MAP[skillId];
        if (!skill) return;

        setSelectedSkillId(skillId);
        setIsTargeting(true);
    };
    
    const handleTargetSelection = (target: Personaje | Enemy) => {
        if (selectedSkillId) {
            onSkillExecute(selectedSkillId, target);
        }
        setIsTargeting(false);
        setSelectedSkillId(null);
    }
    
    const allies = personaje ? [personaje] : [];
    const enemies = enemy ? [enemy] : [];

    const handleCloseArena = () => {
        onOpenChange(false);
        setIsTargeting(false);
        setIsDesignerMode(false);
        setSelectedSkillId(null);
    }

    const currentSkill = selectedSkillId ? ALL_SKILLS_MAP[selectedSkillId] : null;
    let availableAllies = allies;
    let availableEnemies = enemies;

    if (currentSkill) {
        if (currentSkill.objetivo === 'Enemigo' || currentSkill.objetivo === 'Todos los Enemigos') {
            availableAllies = [];
        }
        if (currentSkill.objetivo === 'Aliado' || currentSkill.objetivo === 'Todos los Aliados' || currentSkill.objetivo === 'Propio') {
            availableEnemies = [];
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
                            <CardContent className="p-2 flex gap-4">
                                <BattleControls 
                                    personaje={personaje}
                                    onSkillClick={handleSkillClick} 
                                />
                                
                                {isTargeting && (
                                     <TargetSelection 
                                        allies={availableAllies}
                                        enemies={availableEnemies}
                                        onSelect={handleTargetSelection}
                                        onCancel={() => setIsTargeting(false)}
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
