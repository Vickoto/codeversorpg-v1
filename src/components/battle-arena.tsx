

'use client';

import { Swords } from 'lucide-react';
import type { Personaje, Enemy, BattleLogEntry, InventoryItem, Habilidad, Zone } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { BattleScene } from './battle-scene';
import { BattleControls } from './battle-controls';


type BattleArenaProps = {
    personaje: Personaje;
    enemy: Enemy | null;
    zone: Zone | null;
    isPlayerTurn: boolean;
    handlePlayerAttack: () => void;
    onReturnToHub: () => void;
}

export function BattleArena({ 
    personaje, 
    enemy,
    zone,
    isPlayerTurn,
    handlePlayerAttack,
    onReturnToHub,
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
      <BattleScene 
        player={personaje}
        enemy={enemy}
        backgroundUrl={zone.battleBackgroundUrl}
      />
      <BattleControls 
        player={personaje}
        onAttack={handlePlayerAttack}
      />
    </div>
  );
}
