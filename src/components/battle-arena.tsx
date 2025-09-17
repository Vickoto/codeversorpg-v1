

'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Swords, Shield, Sparkles, Tag, Dices, Backpack, FlaskConical } from 'lucide-react';
import type { Player, Enemy, BattleLogEntry, Personaje, InventoryItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';

type BattleArenaProps = {
  player: Player;
  enemy: Enemy | null;
  personaje: Personaje;
  onBattleEnd: (result: 'win' | 'lose') => void;
  onUseItem: (itemId: string) => void;
};

const CharacterCard = ({
  character,
  isPlayer,
  shake,
}: {
  character: Player | Enemy;
  isPlayer: boolean;
  shake: boolean;
}) => {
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
              {character.hp} / {character.maxHp} HP
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};


export function BattleArena({ player, enemy, personaje, onBattleEnd, onUseItem }: BattleArenaProps) {
  const [playerState, setPlayerState] = useState(player);
  const [enemyState, setEnemyState] = useState<Enemy | null>(null);
  const [battleLog, setBattleLog] = useState<BattleLogEntry[]>([]);
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [winner, setWinner] = useState<'player' | 'enemy' | null>(null);
  const [playerShake, setPlayerShake] = useState(false);
  const [enemyShake, setEnemyShake] = useState(false);
  const [isInventoryOpen, setIsInventoryOpen] = useState(false);

  useEffect(() => {
    if (enemy) {
      setEnemyState(enemy);
      setPlayerState(player);
      setWinner(null);
      setIsPlayerTurn(true);
      setBattleLog([{ id: 0, message: `¡Un ${enemy.enemyType} (${enemy.enemyMood}) salvaje apareció!` }]);
    }
  }, [enemy, player]);

  // Sincroniza el estado del jugador de la arena con el estado global del personaje.
  // Esto es crucial para reflejar cambios como la curación por pociones.
  useEffect(() => {
    setPlayerState(prevPlayerState => ({
      ...prevPlayerState,
      hp: personaje.statsDerivadas.hpActual,
      maxHp: personaje.statsDerivadas.hpMax,
    }));
  }, [personaje.statsDerivadas.hpActual, personaje.statsDerivadas.hpMax]);


  const addLog = (message: string) => {
    setBattleLog(prev => [{ id: prev.length, message }, ...prev]);
  };
  
  const triggerShake = (target: 'player' | 'enemy') => {
    if (target === 'player') setPlayerShake(true);
    else setEnemyShake(true);
    setTimeout(() => {
      setPlayerShake(false);
      setEnemyShake(false);
    }, 500);
  };

  const handlePlayerAttack = useCallback(() => {
    if (!isPlayerTurn || !enemyState || winner) return;
    
    const diceRoll = Math.floor(Math.random() * 7) + 1;
    const baseDamage = playerState.level * 20; 
    let damage = 0;
    let attackType = '';

    if (diceRoll <= 4) {
      damage = baseDamage;
      attackType = 'un golpe de prueba';
    } else if (diceRoll <= 6) {
      damage = Math.floor(baseDamage * 1.5);
      attackType = 'un potente golpe de prueba';
    } else {
      damage = baseDamage * 2;
      attackType = '¡un GOLPE CRÍTICO de prueba!';
    }
    
    addLog(`> Atacas con ${attackType} e infliges ${damage} de daño a ${enemyState.name}.`);
    
    const newEnemyHp = Math.max(0, enemyState.hp - damage);
    setEnemyState({ ...enemyState, hp: newEnemyHp });
    triggerShake('enemy');

    if (newEnemyHp <= 0) {
      setWinner('player');
      addLog(`> ¡Has derrotado a ${enemyState.name}! ¡VICTORIA!`);
      onBattleEnd('win');
    } else {
      setIsPlayerTurn(false);
    }
  }, [isPlayerTurn, enemyState, playerState, winner, onBattleEnd]);

  const handlePlayerDefend = () => {
    if (!isPlayerTurn || !enemyState || winner) return;
    addLog('> Te preparas para el siguiente ataque.');
    setIsPlayerTurn(false);
  };

  const handleUseItem = (item: InventoryItem) => {
    if (!isPlayerTurn || !enemyState || winner) return;
    onUseItem(item.id);
    addLog(`> Usas ${item.nombre}.`);
    setIsInventoryOpen(false);
    setIsPlayerTurn(false);
  }
  
  useEffect(() => {
    if (!isPlayerTurn && !winner && enemyState && playerState) {
      const enemyTurnTimeout = setTimeout(() => {
        const damage = Math.floor(Math.random() * 5) + 1; 
        addLog(`> ${enemyState.name} te ataca e inflige ${damage} de daño.`);

        const newPlayerHp = Math.max(0, playerState.hp - damage);
        // We only update the local state, the main state will be updated via onUseItem prop
        setPlayerState(p => ({ ...p, hp: newPlayerHp }));
        triggerShake('player');

        if (newPlayerHp <= 0) {
          setWinner('enemy');
          addLog('> Has sido derrotado. Fin del juego.');
          onBattleEnd('lose');
        } else {
          setIsPlayerTurn(true);
        }
      }, 1500);
      return () => clearTimeout(enemyTurnTimeout);
    }
  }, [isPlayerTurn, winner, enemyState, playerState, onBattleEnd]);

  if (!enemy || !enemyState) {
    return (
      <Card className="h-full flex flex-col items-center justify-center border-dashed border-primary/50 text-center bg-black/30 backdrop-blur-sm border-white/10">
        <CardHeader>
          <CardTitle className="text-2xl text-glow-primary">Arena de Batalla</CardTitle>
          <CardDescription>Esperando a un oponente...</CardDescription>
        </CardHeader>
        <CardContent>
          <Dices className="size-16 animate-pulse text-primary" />
          <p className="mt-4 text-muted-foreground">Usa el generador para invocar un enemigo.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full flex flex-col bg-black/30 backdrop-blur-sm border-white/10">
      <CardContent className="p-2 md:p-4 flex-grow flex flex-col gap-2 min-h-0">
        {/* Character Display Area */}
        <div className="flex flex-col md:flex-row gap-2 items-center justify-around">
          <CharacterCard character={playerState} isPlayer={true} shake={playerShake} />
          <CharacterCard character={enemyState} isPlayer={false} shake={enemyShake} />
        </div>

        {/* Info & Battle Log */}
        <div className="flex-grow grid grid-rows-2 grid-cols-1 md:grid-cols-3 md:grid-rows-1 gap-2 min-h-0">
          <Card className="md:col-span-1 bg-secondary/20 p-2 overflow-y-auto">
             <h4 className="text-xs font-bold flex items-center gap-1 mb-1 border-b pb-1 border-primary/20"><Sparkles className="text-accent size-3" /> Especial</h4>
             <div className="space-y-1">
               {enemyState.specialCharacteristics.map((char, i) => (
                  <Badge key={i} variant="secondary" className="mr-1 mb-1 text-[10px] p-1 leading-none h-auto">{char}</Badge>
               ))}
             </div>
             <h4 className="text-xs font-bold flex items-center gap-1 mt-2 mb-1 border-b pb-1 border-primary/20"><Tag className="text-accent size-3" /> Estrategia</h4>
              <p className="text-[11px] text-muted-foreground">{enemyState.suggestedStrategy}</p>
          </Card>
          <Card className="md:col-span-2 bg-secondary/20 p-2 flex flex-col min-h-0">
            <h4 className="text-xs font-bold border-b pb-1 border-primary/20 mb-1">Registro de Combate</h4>
            <ScrollArea className="flex-grow">
              <div className="p-1 space-y-1">
                {battleLog.map((entry) => <p key={entry.id} className="font-mono text-[11px] leading-tight">{entry.message}</p>)}
              </div>
            </ScrollArea>
          </Card>
        </div>
      </CardContent>

      {winner ? (
         <CardFooter className="p-2 border-t border-border mt-auto">
           <Button className="w-full" onClick={() => setEnemyState(null)}>Nueva Batalla</Button>
         </CardFooter>
      ) : (
        <CardFooter className="p-2 border-t border-border mt-auto grid grid-cols-3 gap-2">
          <Button onClick={handlePlayerAttack} disabled={!isPlayerTurn || winner !== null} variant="destructive">
            <Swords className="mr-2" /> Atacar
          </Button>
          <Button onClick={handlePlayerDefend} disabled={!isPlayerTurn || winner !== null} variant="outline">
            <Shield className="mr-2" /> Defender
          </Button>
          <Sheet open={isInventoryOpen} onOpenChange={setIsInventoryOpen}>
            <SheetTrigger asChild>
              <Button disabled={!isPlayerTurn || winner !== null} variant="secondary">
                <Backpack className="mr-2" /> Inventario
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Bolsa de Consumibles</SheetTitle>
              </SheetHeader>
              <div className="py-4">
                {personaje.inventario.consumibles.length > 0 ? (
                  <div className='space-y-2'>
                    {personaje.inventario.consumibles.map(item => (
                      <div key={item.id} className="flex justify-between items-center p-2 rounded-md bg-secondary/20">
                        <div>
                          <p className="font-semibold">{item.nombre} (x{item.cantidad})</p>
                          <p className="text-xs text-muted-foreground">{item.descripcion}</p>
                        </div>
                        <Button size="sm" onClick={() => handleUseItem(item)}>Usar</Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className='text-muted-foreground text-center'>No tienes objetos consumibles.</p>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </CardFooter>
      )}
    </Card>
  );
}
