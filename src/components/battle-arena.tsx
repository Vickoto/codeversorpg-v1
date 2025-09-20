

'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Swords, Shield, Bot, BarChart3, ArrowLeft, RotateCw, FlaskConical, Sparkles, Map } from 'lucide-react';
import type { Personaje, Enemy, BattleLogEntry, InventoryItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import Link from 'next/link';
import { Alert, AlertTitle, AlertDescription } from './ui/alert';
import { Separator } from './ui/separator';

type CharacterCardProps = {
  character: { name: string; hp: number; maxHp: number; level?: number, avatarUrl: string, imageHint:string };
  isPlayer: boolean;
  shake: boolean;
};

const CharacterCard = ({
  character,
  isPlayer,
  shake,
}: CharacterCardProps) => {
  const hpPercentage = (character.hp / character.maxHp) * 100;
  return (
    <Card
      className={cn(
        'w-full max-w-sm text-center transition-transform duration-500 bg-black/30 backdrop-blur-sm border-white/10 shrink-0',
        shake && 'animate-shake',
        isPlayer ? 'border-primary' : 'border-destructive'
      )}
    >
      <CardHeader className="p-2 md:p-4">
        <CardTitle className={cn('text-xl md:text-2xl', isPlayer ? 'text-glow-primary' : 'text-destructive')}>
          {character.name}
        </CardTitle>
        {'level' in character && (
          <CardDescription className="capitalize text-xs md:text-sm">
            Nivel {character.level}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent className="flex flex-col items-center p-2 pt-0 md:p-4">
        <Image
          src={character.avatarUrl}
          alt={character.name}
          width={100}
          height={100}
          className={cn('rounded-full border-4 mb-2 md:mb-4 size-20 md:size-32', isPlayer ? 'border-primary' : 'border-destructive')}
          data-ai-hint={character.imageHint}
        />
        <div className="w-full space-y-2">
          <div className="relative">
            <Progress value={hpPercentage} className="h-3 md:h-4" />
            <span className="absolute inset-0 flex items-center justify-center text-[10px] md:text-xs font-mono text-white mix-blend-difference">
              {Math.ceil(character.hp)} / {character.maxHp} HP
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const ConsumableBelt = ({ items, onUseItem, disabled }: { items: InventoryItem[], onUseItem: (item: InventoryItem) => void, disabled: boolean }) => {
    if (items.length === 0) {
        return (
            <div className="text-center p-2">
                <p className="text-sm text-muted-foreground">Sin consumibles</p>
            </div>
        )
    }

    return (
        <div className='space-y-1'>
            {items.map(item => (
                 <div key={item.id} className="flex justify-between items-center p-1 rounded-md bg-background/50">
                    <div>
                        <p className="font-semibold text-xs">{item.nombre} (x{item.cantidad})</p>
                    </div>
                    <Button size="sm" onClick={() => onUseItem(item)} disabled={disabled} className='h-7'>
                        <Sparkles className="mr-1 size-3"/> Usar
                    </Button>
                </div>
            ))}
        </div>
    )
}

type BattleArenaProps = {
    personaje: Personaje;
    enemy: Enemy | null;
    battleLog: BattleLogEntry[];
    winner: 'player' | 'enemy' | null;
    isPlayerTurn: boolean;
    isBossBattle: boolean;
    handlePlayerAttack: () => void;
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
    handlePlayerDefend,
    handleUseItemInBattle,
    handleRestartBattle,
    onReturnToHub,
}: BattleArenaProps) {
  const [playerShake, setPlayerShake] = useState(false);
  const [enemyShake, setEnemyShake] = useState(false);
  const [showRestartButton, setShowRestartButton] = useState(false);


  useEffect(() => {
    if (winner === 'enemy') {
        setShowRestartButton(true);
    } else if (winner === 'player') {
        setShowRestartButton(false);
    }
  }, [winner]);


  useEffect(() => {
    const lastLog = battleLog[0]?.message;
    if (!lastLog) return;
    if (lastLog.includes(`infliges`)) {
      setEnemyShake(true);
      const timer = setTimeout(() => setEnemyShake(false), 500);
      return () => clearTimeout(timer);
    }
    if (lastLog.includes(`te ataca`)) {
        setPlayerShake(true);
        const timer = setTimeout(() => setPlayerShake(false), 500);
        return () => clearTimeout(timer);
    }
  }, [battleLog]);
  

  if (!personaje || !enemy) {
    return (
      <Card className="h-full flex flex-col items-center justify-center border-dashed border-primary/50 text-center bg-black/30 backdrop-blur-sm border-white/10">
        <CardHeader>
          <CardTitle className="text-2xl text-glow-primary">Arena de Batalla Vacía</CardTitle>
          <CardDescription>No hay ningún desafío activo. Vuelve a la página de entrenamiento.</CardDescription>
        </CardHeader>
        <CardContent>
            <Link href="/prologue" passHref>
                <Button>
                    <ArrowLeft className="mr-2" />
                    Volver al Prólogo
                </Button>
            </Link>
        </CardContent>
      </Card>
    );
  }

  const playerForCard = {
      name: personaje.nombre,
      hp: personaje.statsDerivadas.hpActual,
      maxHp: personaje.statsDerivadas.hpMax,
      level: personaje.nivel,
      avatarUrl: personaje.avatarUrl,
      imageHint: personaje.imageHint,
  };

  const healingConsumables = personaje.inventario.consumibles.filter(item => item.id.includes('hp-potion'));

  return (
    <div className="w-full flex-grow flex flex-col">
        <Alert className="mb-4 border-primary/50 bg-primary/10">
            <Bot className="h-4 w-4" />
            <AlertTitle>Modo Simulación Activo</AlertTitle>
            <AlertDescription>
            Estás en una batalla de entrenamiento. El botín ganado persistirá mientras la pestaña esté abierta.
            </AlertDescription>
        </Alert>
        <Card className="flex-grow flex flex-col bg-black/30 backdrop-blur-sm border-white/10">
            <CardContent className="p-2 md:p-4 flex-grow flex flex-col gap-2 min-h-0">
                <div className="flex flex-col md:flex-row gap-2 items-center justify-around">
                <CharacterCard character={playerForCard} isPlayer={true} shake={playerShake} />
                <CharacterCard character={enemy} isPlayer={false} shake={enemyShake} />
                </div>

                <div className="flex flex-col md:flex-row gap-2 flex-grow min-h-0">
                    <div className='flex-grow flex flex-col gap-2 min-h-0'>
                        <Collapsible>
                            <CollapsibleTrigger asChild>
                                <Button variant="outline" className="w-full md:hidden mb-2">
                                    <Bot className="mr-2" />
                                    Ver Estrategia del Enemigo
                                </Button>
                            </CollapsibleTrigger>
                            <CollapsibleContent className='md:block'>
                                <Card className="bg-secondary/20 p-2 overflow-y-auto">
                                    <h4 className="text-xs font-bold flex items-center gap-1 mb-1 border-b pb-1 border-primary/20"><Bot className="text-accent size-3" /> Estrategia</h4>
                                    <div className="space-y-1 my-2">
                                    {enemy.specialCharacteristics.map((char, i) => (
                                        <Badge key={i} variant="secondary" className="mr-1 mb-1 text-[10px] p-1 leading-none h-auto">{char}</Badge>
                                    ))}
                                    </div>
                                    <p className="text-[11px] text-muted-foreground">{enemy.suggestedStrategy}</p>
                                </Card>
                            </CollapsibleContent>
                        </Collapsible>

                        <Card className="h-48 bg-secondary/20 p-2 flex flex-col min-h-0">
                            <h4 className="text-xs font-bold border-b pb-1 border-primary/20 mb-1 flex-shrink-0">Registro de Combate</h4>
                            <ScrollArea className="flex-grow">
                            <div className="p-1 space-y-1">
                                {battleLog.map((entry) => <p key={entry.id} className="font-mono text-[11px] leading-tight">{entry.message}</p>)}
                            </div>
                            </ScrollArea>
                        </Card>
                    </div>

                    <div className='w-full md:w-56 flex-shrink-0'>
                         <Card className="bg-secondary/20 p-2 flex flex-col h-full">
                             <h4 className="text-xs font-bold border-b pb-1 border-primary/20 mb-2 flex-shrink-0 flex items-center gap-1"><FlaskConical className='size-3'/>Cinturón</h4>
                              <ScrollArea className="flex-grow">
                                <ConsumableBelt items={healingConsumables} onUseItem={handleUseItemInBattle} disabled={!isPlayerTurn || !!winner} />
                              </ScrollArea>
                         </Card>
                    </div>
                </div>
            </CardContent>

            <CardFooter className="p-2 border-t border-border mt-auto">
                {winner === 'player' ? (
                     <div className='w-full grid grid-cols-1 md:grid-cols-2 gap-2'>
                        <Link href="/prologue" passHref>
                            <Button variant="secondary" className='w-full'>
                                <ArrowLeft className="mr-2"/>
                                Continuar Aventura
                            </Button>
                        </Link>
                        <Link href="/training" passHref>
                            <Button variant="outline" className='w-full'>
                                <Map className="mr-2"/>
                                Mapa del Mundo (Sim)
                            </Button>
                        </Link>
                    </div>
                ) : showRestartButton ? (
                    <div className='w-full grid grid-cols-1 md:grid-cols-2 gap-2'>
                         <Button onClick={() => { setShowRestartButton(false); handleRestartBattle(); }} className="w-full">
                            <RotateCw className="mr-2"/>
                            Intentarlo de Nuevo
                        </Button>
                        <Link href="/prologue" passHref>
                            <Button variant="outline" className='w-full'>
                                <ArrowLeft className="mr-2"/>
                                Volver al Prólogo
                            </Button>
                        </Link>
                    </div>
                ) : (
                    <div className='w-full grid grid-cols-2 gap-2'>
                        <Button onClick={handlePlayerAttack} disabled={!isPlayerTurn} variant="destructive">
                        <Swords className="mr-2" /> Atacar
                        </Button>
                        <Button onClick={handlePlayerDefend} disabled={!isPlayerTurn} variant="outline">
                        <Shield className="mr-2" /> Defender
                        </Button>
                    </div>
                )}
                </CardFooter>
        </Card>
    </div>
  );
}
