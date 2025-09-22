/**
 * @fileOverview La Arena de Batalla (v5.0).
 * Re-forjada para ser una experiencia cinematográfica a pantalla casi completa,
 * con controles optimizados para máxima visibilidad.
 */
'use client';

import React, { useState } from 'react';
import type { Personaje, Enemy } from '@/lib/types';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Swords, Zap, DoorOpen } from 'lucide-react';
import Image from 'next/image';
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
    }

    return (
        <Dialog open={isOpen} onOpenChange={handleCloseArena}>
            <DialogContent className="w-screen h-screen max-w-full rounded-none p-0 border-4 border-primary bg-black">
                <div className="relative w-full h-full">
                    
                    <Button variant="ghost" size="icon" className="absolute top-4 right-12 z-30" onClick={handleCloseArena}>
                        <DoorOpen />
                    </Button>
                    
                    <BattleScene player={personaje} enemy={enemy} />
                    
                    {/* Consola de Control Unificada */}
                    <div className="absolute bottom-0 left-0 right-0 z-20">
                         <Card className="w-full bg-black/50 backdrop-blur-sm border-t-2 border-white/20 rounded-none">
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
