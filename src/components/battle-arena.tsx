

'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Swords, Shield, Backpack, Bot, BarChart3, ArrowLeft, RotateCw } from 'lucide-react';
import type { Personaje } from '@/lib/types';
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
import { useBattleLogic } from '@/hooks/useBattleLogic';
import { useCharacterLogic } from '@/hooks/useCharacterLogic';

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
              {character.hp} / {character.maxHp} HP
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};


export function BattleArena() {
  const router = useRouter();
  
  // Como BattleArena es autónomo, obtiene su propio acceso a los datos del personaje.
  // El `null` para `user` y `false` para `isTrainingMode` son correctos aquí,
  // ya que el hook de lógica se encargará de cargar los datos desde `sessionStorage`.
  const { trainingPersonaje, updatePersonajeState } = useCharacterLogic(null, true, null);
  
  // Ahora pasamos el personaje de entrenamiento (o nulo si aún no se ha cargado)
  const {
    enemy,
    battleLog,
    winner,
    isPlayerTurn,
    handlePlayerAttack,
    handlePlayerDefend,
  } = useBattleLogic(trainingPersonaje, updatePersonajeState);

  const [playerShake, setPlayerShake] = useState(false);
  const [enemyShake, setEnemyShake] = useState(false);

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
  

  const handleFinishSimulation = () => {
    sessionStorage.removeItem('trainingBattleState');
    sessionStorage.removeItem('trainingPersonaje');
    router.push('/training');
  };

  // Esperar a que se cargue el personaje de entrenamiento desde sessionStorage
  if (!trainingPersonaje || !enemy) {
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
      name: trainingPersonaje.nombre,
      hp: trainingPersonaje.statsDerivadas.hpActual,
      maxHp: trainingPersonaje.statsDerivadas.hpMax,
      level: trainingPersonaje.nivel,
      avatarUrl: trainingPersonaje.avatarUrl,
      imageHint: trainingPersonaje.imageHint,
  };

  const inventoryLink = "/training/inventory";
  const equipmentLink = "/training/equipment";

  return (
    <div className="w-full flex-grow flex flex-col">
        <Alert className="mb-4 border-primary/50 bg-primary/10">
            <Bot className="h-4 w-4" />
            <AlertTitle>Modo Simulación Activo</AlertTitle>
            <AlertDescription>
            Estás en una batalla de entrenamiento. El estado persistirá mientras la pestaña esté abierta.
            </AlertDescription>
        </Alert>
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
                        <Button className="w-full md:col-start-3" onClick={handleFinishSimulation}>
                            <RotateCw className="mr-2"/>
                            Finalizar Simulación
                        </Button>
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
