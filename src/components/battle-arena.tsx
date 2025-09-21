
'use client';

import { Swords } from 'lucide-react';
import type { Personaje, Enemy, BattleLogEntry, InventoryItem, Habilidad } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';


type BattleArenaProps = {
    personaje: Personaje;
    enemy: Enemy | null;
    battleLog: BattleLogEntry[];
    winner: 'player' | 'enemy' | null;
    isPlayerTurn: boolean;
    isBossBattle: boolean;
    handlePlayerAttack: () => void;
    handlePlayerSkill: (habilidad: Habilidad) => void;
    handlePlayerDefend: () => void;
    handleUseItemInBattle: (item: InventoryItem) => void;
    handleRestartBattle: () => void;
    onReturnToHub: () => void;
}

export function BattleArena({ 
    personaje, 
    enemy,
    battleLog,
    winner,
    isPlayerTurn,
    isBossBattle,
    handlePlayerAttack,
    handlePlayerSkill,
    handlePlayerDefend,
    handleUseItemInBattle,
    handleRestartBattle,
    onReturnToHub,
}: BattleArenaProps) {
  
  return (
    <div className="w-full flex-grow flex flex-col">
      <Card className="h-full flex flex-col items-center justify-center border-dashed border-destructive/50 text-center bg-black/30 backdrop-blur-sm border-white/10">
        <CardHeader>
          <CardTitle className="text-2xl text-glow-primary">Arena de Batalla Purgada</CardTitle>
          <CardDescription>Este sistema está siendo reconstruido.</CardDescription>
        </CardHeader>
        <CardContent>
            <Button onClick={onReturnToHub}>
                <ArrowLeft className="mr-2" />
                Volver
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
