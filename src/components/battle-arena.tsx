
'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Swords, Shield, Sparkles, Tag, Dices } from 'lucide-react';
import type { Player, Enemy, BattleLogEntry } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

type BattleArenaProps = {
  player: Player;
  enemy: Enemy | null;
  onBattleEnd: (result: 'win' | 'lose') => void;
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
        'w-full max-w-sm text-center transition-transform duration-500 bg-black/30 backdrop-blur-sm border-white/10',
        shake && 'animate-shake',
        isPlayer ? 'border-primary' : 'border-destructive'
      )}
    >
      <CardHeader>
        <CardTitle className={cn('text-2xl', isPlayer ? 'text-glow-primary' : 'text-destructive')}>
          {character.name}
        </CardTitle>
        {'level' in character && (
          <CardDescription className="capitalize">
            Nivel {character.level}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent className="flex flex-col items-center">
        <Image
          src={character.avatarUrl}
          alt={character.name}
          width={150}
          height={150}
          className={cn('rounded-full border-4 mb-4', isPlayer ? 'border-primary' : 'border-destructive')}
          data-ai-hint={character.imageHint}
        />
        <div className="w-full space-y-2">
          <div className="relative">
            <Progress value={hpPercentage} className="h-4" />
            <span className="absolute inset-0 flex items-center justify-center text-xs font-mono text-white mix-blend-difference">
              {character.hp} / {character.maxHp} HP
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};


export function BattleArena({ player, enemy, onBattleEnd }: BattleArenaProps) {
  const [playerState, setPlayerState] = useState(player);
  const [enemyState, setEnemyState] = useState<Enemy | null>(null);
  const [battleLog, setBattleLog] = useState<BattleLogEntry[]>([]);
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [winner, setWinner] = useState<'player' | 'enemy' | null>(null);
  const [playerShake, setPlayerShake] = useState(false);
  const [enemyShake, setEnemyShake] = useState(false);

  useEffect(() => {
    if (enemy) {
      setEnemyState(enemy);
      setPlayerState(player);
      setWinner(null);
      setIsPlayerTurn(true);
      setBattleLog([{ id: 0, message: `¡Un ${enemy.enemyType} (${enemy.enemyMood}) salvaje apareció!` }]);
    }
  }, [enemy, player]);

  const addLog = (message: string) => {
    setBattleLog(prev => [...prev, { id: prev.length, message }]);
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
    
    // Lógica de combate (MODIFICADA PARA PRUEBAS)
    const diceRoll = Math.floor(Math.random() * 7) + 1;
    const baseDamage = playerState.level * 20; // Daño base aumentado para pruebas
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
  
  useEffect(() => {
    if (!isPlayerTurn && !winner && enemyState && playerState) {
      const enemyTurnTimeout = setTimeout(() => {
        const damage = Math.floor(Math.random() * 5) + 1; // Daño del enemigo reducido para pruebas
        addLog(`> ${enemyState.name} te ataca e inflige ${damage} de daño.`);

        const newPlayerHp = Math.max(0, playerState.hp - damage);
        setPlayerState({ ...playerState, hp: newPlayerHp });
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
    <div className="flex flex-col h-full gap-4">
      {/* Character Display Area - Compacted for mobile */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-around">
        <CharacterCard character={playerState} isPlayer={true} shake={playerShake} />
        <CharacterCard character={enemyState} isPlayer={false} shake={enemyShake} />
      </div>

      {/* Info Panels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="md:col-span-1 bg-black/30 backdrop-blur-sm border-white/10">
           <CardHeader className="pb-2">
             <CardTitle className="text-lg flex items-center gap-2"><Sparkles className="text-accent" /> Especial</CardTitle>
           </CardHeader>
           <CardContent className="space-y-1">
             {enemyState.specialCharacteristics.map((char, i) => (
                <Badge key={i} variant="secondary" className="mr-1 mb-1">{char}</Badge>
             ))}
           </CardContent>
        </Card>
        <Card className="md:col-span-2 bg-black/30 backdrop-blur-sm border-white/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2"><Tag className="text-accent" /> Estrategia de IA</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{enemyState.suggestedStrategy}</p>
          </CardContent>
        </Card>
      </div>

      {/* Battle Log and Actions */}
      <Card className="bg-black/30 backdrop-blur-sm border-white/10">
        <CardContent className="p-2">
          <ScrollArea className="h-28 w-full">
            <div className="p-4 font-mono text-sm">
              {battleLog.map((entry) => <p key={entry.id}>{entry.message}</p>)}
            </div>
          </ScrollArea>
        </CardContent>
        {winner ? (
           <CardFooter className="p-2">
             <Button className="w-full" onClick={() => setEnemyState(null)}>Nueva Batalla</Button>
           </CardFooter>
        ) : (
          <CardFooter className="p-2 grid grid-cols-2 gap-2">
            <Button onClick={handlePlayerAttack} disabled={!isPlayerTurn || winner !== null} variant="destructive">
              <Swords className="mr-2" /> Atacar
            </Button>
            <Button onClick={handlePlayerDefend} disabled={!isPlayerTurn || winner !== null} variant="outline">
              <Shield className="mr-2" /> Defender
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  );
}
