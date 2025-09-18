'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Swords, Shield, Backpack, Bot, BarChart3, ArrowLeft } from 'lucide-react';
import type { Personaje, Enemy, BattleLogEntry, BattleResult } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Alert, AlertTitle, AlertDescription } from './ui/alert';

type BattleArenaProps = {
  personaje: Personaje;
  battleState: {
    enemy: Enemy | null;
    battleLog: BattleLogEntry[];
    winner: 'player' | 'enemy' | null;
  };
  setBattleState: React.Dispatch<React.SetStateAction<{
    enemy: Enemy | null;
    battleLog: BattleLogEntry[];
    winner: 'player' | 'enemy' | null;
  }>>;
  onBattleEnd: (result: BattleResult) => void;
  onPlayerTakeDamage: (damage: number) => void;
  isTrainingMode: boolean;
};

const CharacterCard = ({
  character,
  isPlayer,
  shake,
}: {
  character: { name: string; hp: number; maxHp: number; level?: number, avatarUrl: string, imageHint:string };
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


export function BattleArena({ 
    personaje, 
    battleState,
    setBattleState,
    onBattleEnd, 
    onPlayerTakeDamage,
    isTrainingMode,
}: BattleArenaProps) {
  const { enemy, battleLog, winner } = battleState;
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [playerShake, setPlayerShake] = useState(false);
  const [enemyShake, setEnemyShake] = useState(false);
  const router = useRouter();

  const addLog = useCallback((message: string) => {
    setBattleState(prev => ({...prev, battleLog: [{ id: crypto.randomUUID(), message }, ...prev.battleLog]}));
  }, [setBattleState]);

  const triggerShake = (target: 'player' | 'enemy') => {
    if (target === 'player') setPlayerShake(true);
    else setEnemyShake(true);
    setTimeout(() => {
      setPlayerShake(false);
      setEnemyShake(false);
    }, 500);
  };

  const handlePlayerAttack = useCallback(() => {
    if (!isPlayerTurn || !enemy || winner) return;
    
    const diceRoll = Math.floor(Math.random() * 7) + 1;
    const baseDamage = personaje.statsDerivadas.ataqueFisico; 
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
    
    addLog(`> Atacas con ${attackType} e infliges ${damage} de daño a ${enemy.name}.`);
    
    const newEnemyHp = Math.max(0, enemy.hp - damage);
    setBattleState(prev => ({...prev, enemy: prev.enemy ? {...prev.enemy, hp: newEnemyHp} : null}));
    triggerShake('enemy');

    if (newEnemyHp <= 0) {
      addLog(`> ¡Has derrotado a ${enemy.name}! ¡VICTORIA!`);
      setBattleState(prev => ({ ...prev, winner: 'player' }));
      onBattleEnd({ result: 'win' });
    } else {
      setIsPlayerTurn(false);
    }
  }, [isPlayerTurn, enemy, personaje, winner, onBattleEnd, addLog, setBattleState]);

  const handlePlayerDefend = () => {
    if (!isPlayerTurn || !enemy || winner) return;
    addLog('> Te preparas para el siguiente ataque.');
    setIsPlayerTurn(false);
  };

  const handleFinishSimulation = () => {
    sessionStorage.removeItem('trainingBattleState');
    sessionStorage.removeItem('trainingPersonaje');
    router.push('/training');
  };

  useEffect(() => {
    if (!isPlayerTurn && !winner && enemy && personaje) {
      const enemyTurnTimeout = setTimeout(() => {
        const damage = 10;
        addLog(`> ${enemy.name} te ataca e inflige ${damage} de daño.`);
        onPlayerTakeDamage(damage);
        triggerShake('player');
        setIsPlayerTurn(true);
      }, 1500);
      return () => clearTimeout(enemyTurnTimeout);
    }
  }, [isPlayerTurn, winner, enemy, personaje, addLog, onPlayerTakeDamage]);

  useEffect(() => {
    if (personaje.statsDerivadas.hpActual <= 0 && !winner) {
        addLog('> Has sido derrotado. Fin del juego.');
        setBattleState(prev => ({ ...prev, winner: 'enemy' }));
        onBattleEnd({result: 'lose'});
    }
  }, [personaje.statsDerivadas.hpActual, onBattleEnd, winner, addLog, setBattleState]);

  if (!enemy) {
    return (
      <Card className="h-full flex flex-col items-center justify-center border-dashed border-primary/50 text-center bg-black/30 backdrop-blur-sm border-white/10">
        <CardHeader>
          <CardTitle className="text-2xl text-glow-primary">Arena de Batalla Vacía</CardTitle>
          <CardDescription>No hay ningún desafío activo.</CardDescription>
        </CardHeader>
        <CardContent>
            <Link href="/training" passHref>
                <Button>
                    <ArrowLeft className="mr-2" />
                    Volver al Generador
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

  const inventoryLink = isTrainingMode ? "/training/inventory" : "/inventory";
  const equipmentLink = isTrainingMode ? "/training/equipment" : "/equipment";

  return (
    <div className="w-full flex-grow flex flex-col">
        {isTrainingMode && (
            <Alert className="mb-4 border-primary/50 bg-primary/10">
                <Bot className="h-4 w-4" />
                <AlertTitle>Modo Simulación Activo</AlertTitle>
                <AlertDescription>
                Estás en una batalla de entrenamiento. El estado persistirá mientras la pestaña esté abierta.
                </AlertDescription>
            </Alert>
        )}
        <Card className="flex-grow flex flex-col bg-black/30 backdrop-blur-sm border-white/10">
            <CardContent className="p-2 md:p-4 flex-grow flex flex-col gap-2 min-h-0">
                <div className="flex flex-col md:flex-row gap-2 items-center justify-around">
                <CharacterCard character={playerForCard} isPlayer={true} shake={playerShake} />
                <CharacterCard character={enemy} isPlayer={false} shake={enemyShake} />
                </div>

                <div className="flex flex-col gap-2 flex-grow min-h-0">
                    <Collapsible>
                        <CollapsibleTrigger asChild>
                            <Button variant="outline" className="w-full md:hidden mb-2">
                                <Bot className="mr-2" />
                                Ver Estrategia del Enemigo
                            </Button>
                        </CollapsibleTrigger>
                        <CollapsibleContent className='hidden md:block'>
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

                <Card className="flex-grow flex flex-col min-h-0 bg-secondary/20 p-2 h-48 md:h-auto">
                    <h4 className="text-xs font-bold border-b pb-1 border-primary/20 mb-1 flex-shrink-0">Registro de Combate</h4>
                    <ScrollArea className="flex-grow">
                    <div className="p-1 space-y-1">
                        {battleLog.map((entry) => <p key={entry.id} className="font-mono text-[11px] leading-tight">{entry.message}</p>)}
                    </div>
                    </ScrollArea>
                </Card>
                </div>
            </CardContent>

            <CardFooter className="p-2 border-t border-border mt-auto">
                {winner ? (
                    <div className='w-full grid grid-cols-1 md:grid-cols-3 gap-2'>
                        <Link href={inventoryLink} passHref>
                            <Button variant="secondary" className='w-full'>
                                <Backpack className="mr-2" /> Inventario
                            </Button>
                        </Link>
                        <Link href={equipmentLink} passHref>
                            <Button variant="secondary" className='w-full'>
                                <BarChart3 className="mr-2" /> Equipamiento
                            </Button>
                        </Link>
                        <Button className="w-full md:col-start-3" onClick={handleFinishSimulation}>Finalizar Simulación</Button>
                    </div>
                ) : (
                    <div className='w-full grid grid-cols-2 gap-2'>
                        <Button onClick={handlePlayerAttack} disabled={!isPlayerTurn || winner !== null} variant="destructive">
                        <Swords className="mr-2" /> Atacar
                        </Button>
                        <Button onClick={handlePlayerDefend} disabled={!isPlayerTurn || winner !== null} variant="outline">
                        <Shield className="mr-2" /> Defender
                        </Button>
                        <Link href={inventoryLink} passHref>
                            <Button disabled={!isPlayerTurn || winner !== null} variant="secondary" className='w-full'>
                                <Backpack className="mr-2" /> Inventario
                            </Button>
                        </Link>
                        <Link href={equipmentLink} passHref>
                            <Button disabled={!isPlayerTurn || winner !== null} variant="secondary" className='w-full'>
                                <BarChart3 className="mr-2" /> Equipamiento
                            </Button>
                        </Link>
                    </div>
                )}
                </CardFooter>
        </Card>
    </div>
  );
}
