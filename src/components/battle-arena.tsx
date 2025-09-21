
'use client';

import { Swords } from 'lucide-react';
import type { Personaje, Enemy, BattleLogEntry, Zone, InventoryItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import { BattleControls } from './battle-controls';


type BattleArenaProps = {
    personaje: Personaje;
    enemy: Enemy | null;
    zone: Zone | null;
    isPlayerTurn: boolean;
    battleLog: BattleLogEntry[];
    winner: 'player' | 'enemy' | null;
    onPlayerAttack: (skillId?: string) => void;
    onUseItem: (item: InventoryItem) => void;
    onFlee: () => void;
    onReturnToHub: () => void;
    onRestartBattle: () => void;
}

export function BattleArena({ 
    personaje, 
    enemy,
    zone,
    isPlayerTurn,
    battleLog,
    winner,
    onPlayerAttack,
    onUseItem,
    onFlee,
    onReturnToHub,
    onRestartBattle,
}: BattleArenaProps) {
  
  if (!enemy || !zone) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <Card className="bg-black/30 backdrop-blur-sm border-destructive">
          <CardHeader>
            <CardTitle>Error de Simulación</CardTitle>
            <CardDescription>No se pudo cargar el enemigo o la zona de batalla.</CardDescription>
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

  return (
    <div className="w-full h-full max-w-7xl mx-auto flex flex-col gap-4">
      <Card className="w-full aspect-video rounded-lg overflow-hidden border-2 border-primary/50 shadow-lg bg-black flex items-center justify-center">
          <CardContent className="text-center">
              <CardTitle className="text-2xl text-muted-foreground">Escena de Batalla Purgada</CardTitle>
              <CardDescription>Esperando directivas del Arquitecto para la reconstrucción.</CardDescription>
          </CardContent>
      </Card>
      <BattleControls 
        player={personaje}
        enemy={enemy}
        onAttack={onPlayerAttack}
        onUseItem={onUseItem}
        onFlee={onFlee}
        isPlayerTurn={isPlayerTurn}
        battleLog={battleLog}
        winner={winner}
        onRestart={onRestartBattle}
        onReturnToHub={onReturnToHub}
      />
    </div>
  );
}
