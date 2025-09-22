/**
 * @fileOverview La Arena de Batalla (v4.0).
 * Reforjada para usar un único panel de control expandido en la parte inferior,
 * unificando acciones y selección de objetivos.
 */
'use client';

import React, { useState } from 'react';
import type { Personaje, Enemy } from '@/lib/types';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Swords, Zap, ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import { TargetSelection } from './battle-simulation/target-selection';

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

    return (
        <Dialog open={isOpen} onOpenChange={(open) => { onOpenChange(open); setIsTargeting(false); }}>
            <DialogContent className="max-w-7xl h-[90vh] p-0 border-4 border-primary bg-black">
                <div className="relative w-full h-full">
                    {/* Fondo de la Arena */}
                    <Image
                        src="/sprites/training_arena_sim.jpg"
                        alt="Arena de batalla"
                        layout="fill"
                        objectFit="cover"
                        className="z-0"
                    />
                    <div className="absolute inset-0 bg-black/10" />

                    {/* Combatientes */}
                    {personaje && (
                        <div className="absolute bottom-[20%] left-[10%] w-48 h-48 md:w-64 md:h-64 z-10">
                            <Image
                                src={personaje.battleSpriteUrl}
                                alt={personaje.nombre}
                                fill
                                style={{ objectFit: 'contain' }}
                            />
                        </div>
                    )}

                    {enemy && (
                        <div className="absolute bottom-[20%] right-[10%] w-48 h-48 md:w-64 md:h-64 z-10">
                            <Image
                                src={enemy.battleSpriteUrl}
                                alt={enemy.name}
                                fill
                                style={{ objectFit: 'contain' }}
                            />
                        </div>
                    )}
                    
                    {/* Consola de Control Unificada */}
                    <div className="absolute bottom-4 left-4 right-4 z-20">
                         <Card className="w-full bg-black/50 backdrop-blur-sm border-white/20">
                            <CardContent className="p-2 flex gap-4">
                                <div className='w-48 space-y-1'>
                                     <Button className="w-full justify-start" variant="ghost" onClick={handleAttackClick}>
                                        <Swords className="mr-2" /> Ataque
                                    </Button>
                                    <Button className="w-full justify-start" variant="ghost" onClick={handleSkillClick}>
                                        <Zap className="mr-2" /> Habilidad
                                    </Button>
                                    <Button className="w-full justify-start" variant="ghost" onClick={() => onOpenChange(false)}>
                                        <ArrowLeft className="mr-2" /> Volver
                                    </Button>
                                </div>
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
