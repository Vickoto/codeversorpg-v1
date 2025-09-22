/**
 * @fileOverview La Arena de Batalla (v6.0).
 * Re-forjada con un "Modo Arquitecto" que permite arrastrar y
 * redimensionar a los combatientes usando framer-motion.
 */
'use client';

import React, { useState } from 'react';
import type { Personaje, Enemy } from '@/lib/types';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Swords, Zap, DoorOpen, Lock, Unlock } from 'lucide-react';
import { TargetSelection } from './battle-simulation/target-selection';
import { BattleScene } from './battle-simulation/battle-scene';
import { BattleControls } from './battle-simulation/battle-controls';

type BattleArenaProps = {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    personaje: Personaje | null;
    enemy: Enemy | null;
};

export function BattleArena({ isOpen, onOpenChange, personaje, enemy }: BattleArenaProps) {
    const [isTargeting, setIsTargeting] = useState(false);
    const [isDesignerMode, setIsDesignerMode] = useState(false); // Nuevo estado

    const handleAttackClick = () => {
        setIsTargeting(true);
    };

    const handleSkillClick = () => {
        setIsTargeting(true);
    };
    
    const handleTargetSelection = (target: Personaje | Enemy) => {
        console.log("Objetivo seleccionado:", target.nombre || (target as Enemy).name);
        setIsTargeting(false);
    }
    
    const allies = personaje ? [personaje] : [];
    const enemies = enemy ? [enemy] : [];

    const handleCloseArena = () => {
        onOpenChange(false);
        setIsTargeting(false);
        setIsDesignerMode(false); // Reset on close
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
                    
                    {/* Consola de Control Unificada */}
                    <div className="absolute bottom-4 left-4 right-4 z-20">
                         <Card className="w-full max-w-4xl mx-auto bg-black/50 backdrop-blur-sm border-t-2 border-white/20 rounded-lg">
                            <CardContent className="p-2 flex gap-4">
                                <BattleControls onAttack={handleAttackClick} onSkill={handleSkillClick} />
                                
                                {isTargeting && (
                                     <TargetSelection 
                                        allies={allies}
                                        enemies={enemies}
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
