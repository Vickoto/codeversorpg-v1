
'use client';

import type { Personaje, Enemy, BattleLogEntry, Zone, InventoryItem, DamageType } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';

type BattleArenaProps = {
    personaje: Personaje;
    enemy: Enemy | null;
    zone: Zone | null;
    isPlayerTurn: boolean;
    battleLog: BattleLogEntry[];
    winner: 'player' | 'enemy' | null;
    damageEvents: { id: string; amount: number; type: DamageType; isPlayerTarget: boolean }[];
    onPlayerAttack: (skillId?: string) => void;
    onUseItem: (item: InventoryItem) => void;
    onFlee: () => void;
    onReturnToHub: () => void;
    onRestartBattle: () => void;
}

export function BattleArena({ 
    onReturnToHub
}: BattleArenaProps) {
  
    return (
      <div className="w-full h-full flex items-center justify-center">
        <Card className="bg-black/30 backdrop-blur-sm border-destructive">
          <CardHeader>
            <CardTitle>Escena de Batalla Purgada</CardTitle>
            <CardDescription>Esta vista ha sido desmantelada para una reconstrucción. Espera la orden del Arquitecto.</CardDescription>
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
