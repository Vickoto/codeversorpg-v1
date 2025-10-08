/**
 * @fileOverview El Crisol de Batalla (v1.0 - El Escenario Vacío).
 * Este es el componente principal que orquestará la escena de combate,
 * los controles y la lógica de turnos.
 */
'use client';

import type { Personaje, Enemy, InventoryItem, BattleLogEntry } from '@/lib/types';
import React from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from './ui/button';
import { X } from 'lucide-react';

type BattleArenaProps = {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    personaje: Personaje | null;
    enemy: Enemy | null;
    onSkillExecute: (skillId: string, targets: (Personaje | Enemy)[]) => void;
    onItemExecute: (itemId: string, targets: (Personaje | Enemy)[]) => void;
    onEnemyTurn: () => void;
    onFlee: () => void;
    layouts: Record<string, any>;
    setLayouts: (updater: (layouts: Record<string, any>) => Record<string, any>) => void;
};

export function BattleArena({
    isOpen,
    onOpenChange,
    personaje,
    enemy,
    onFlee
}: BattleArenaProps) {

    if (!isOpen) return null;
    
    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-none w-screen h-screen p-0 bg-black border-none rounded-none overflow-hidden">
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                    <p className="text-2xl text-glow-primary">La Arena espera a sus combatientes...</p>
                    <p className="text-muted-foreground">Personaje: {personaje?.nombre || 'N/A'}</p>
                    <p className="text-muted-foreground">Enemigo: {enemy?.name || 'N/A'}</p>
                     <Button variant="destructive" size="icon" onClick={onFlee} className="absolute top-4 right-4">
                        <X />
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
