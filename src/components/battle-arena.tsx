/**
 * @fileOverview La Nueva Arena de Batalla (v1.0).
 * Forjada desde cero siguiendo las directivas del Arquitecto.
 * Es un modal que contiene la escena de batalla y una consola de control mínima.
 */
'use client';

import React from 'react';
import type { Personaje, Enemy } from '@/lib/types';
import { Dialog, DialogContent, DialogOverlay } from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Swords, Zap, ArrowLeft } from 'lucide-react';
import Image from 'next/image';

type BattleArenaProps = {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    personaje: Personaje | null;
    enemy: Enemy | null;
};

export function BattleArena({ isOpen, onOpenChange, personaje, enemy }: BattleArenaProps) {
    if (!personaje || !enemy) {
        return null; // No renderizar nada si falta información esencial.
    }

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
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

                    {/* TODO: Aquí irán los combatientes (Héroe y Enemigo) */}
                    
                    {/* Consola de Control Mínima */}
                    <div className="absolute bottom-4 left-4 z-10">
                        <Card className="w-48 bg-black/50 backdrop-blur-sm border-white/20">
                            <CardContent className="p-2 space-y-1">
                                <Button className="w-full justify-start" variant="ghost">
                                    <Swords className="mr-2" /> Ataque
                                </Button>
                                <Button className="w-full justify-start" variant="ghost">
                                    <Zap className="mr-2" /> Habilidad
                                </Button>
                                <Button className="w-full justify-start" variant="ghost" onClick={() => onOpenChange(false)}>
                                    <ArrowLeft className="mr-2" /> Volver
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
