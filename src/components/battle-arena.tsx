/**
 * @fileOverview La Arena de Combate.
 * Este componente orquesta la escena de batalla, los controles y el log.
 */
'use client';

import React from 'react';
import type { Personaje, Enemy, BattleLogEntry, InventoryItem, DamageType } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BattleScene } from '@/components/battle-simulation/battle-scene';
import { BattleControls } from '@/components/battle-simulation/battle-controls';

type BattleArenaProps = {
    personaje: Personaje;
    enemy: Enemy;
    battleLog: BattleLogEntry[];
    damageEvents: any[]; // Se deja como any por simplicidad temporal
    isPlayerTurn: boolean;
    winner: 'player' | 'enemy' | null;
    onPlayerAttack: (skillId?: string) => void;
    onUseItem: (item: InventoryItem) => void;
    onFlee: () => void;
    onRestartBattle: () => void;
};

export function BattleArena({
    personaje,
    enemy,
    battleLog,
    damageEvents,
    isPlayerTurn,
    winner,
    onPlayerAttack,
    onUseItem,
    onFlee,
    onRestartBattle,
}: BattleArenaProps) {
    return (
        <Card className="w-full max-w-7xl mx-auto bg-black/30 backdrop-blur-sm border-white/10">
            <CardContent className="p-4 space-y-4">
                <BattleScene player={personaje} enemy={enemy} damageEvents={damageEvents} />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-64">
                    <div className="md:col-span-2">
                        <BattleControls
                            personaje={personaje}
                            onAttack={onPlayerAttack}
                            onDefend={() => {}} // Placeholder
                            onUseItem={onUseItem} // Se pasa la función onUseItem
                            onFlee={onFlee}
                            isPlayerTurn={isPlayerTurn}
                            winner={winner}
                            onRestart={onRestartBattle}
                        />
                    </div>
                    <Card className="bg-secondary/30">
                        <CardContent className="p-2 h-full">
                            <ScrollArea className="h-full">
                                <div className="p-2 space-y-2 text-sm">
                                    {battleLog.map(entry => (
                                        <p key={entry.id} className="font-mono">{`> ${entry.message}`}</p>
                                    ))}
                                </div>
                            </ScrollArea>
                        </CardContent>
                    </Card>
                </div>
            </CardContent>
        </Card>
    );
}
