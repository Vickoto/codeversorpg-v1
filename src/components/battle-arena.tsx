

'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Swords, Shield, Backpack, Dices, Bot, BarChart3 } from 'lucide-react';
import type { Player, Enemy, BattleLogEntry, Personaje, InventoryItem, BattleResult, BattleRewards, EquipmentItem, EquipmentBonuses } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { InventoryHub } from './inventory-hub';
import { EquipmentHub } from './equipment-hub';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';

type BattleArenaProps = {
  personaje: Personaje;
  enemy: Enemy | null;
  onBattleEnd: (result: BattleResult) => void;
  onUseItem: (itemId: string) => void;
  onPlayerTakeDamage: (damage: number) => void;
  isTrainingMode: boolean;
  onEquipItem: (item: EquipmentItem, slot: keyof Personaje['equipo']) => void;
  onUnequipItem: (slot: keyof Personaje['equipo']) => void;
  onDropNoviceGear: () => void;
  onDropNovicePack: () => void;
  equipmentBonuses: EquipmentBonuses;
  onRewardsCalculated: (rewards: BattleRewards) => void;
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
    enemy: initialEnemy, 
    onBattleEnd, 
    onUseItem, 
    onPlayerTakeDamage, 
    isTrainingMode,
    onEquipItem,
    onUnequipItem,
    onDropNoviceGear,
    onDropNovicePack,
    equipmentBonuses,
    onRewardsCalculated,
}: BattleArenaProps) {
  const [enemy, setEnemy] = useState<Enemy | null>(null);
  const [battleLog, setBattleLog] = useState<BattleLogEntry[]>([]);
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [winner, setWinner] = useState<'player' | 'enemy' | null>(null);
  const [playerShake, setPlayerShake] = useState(false);
  const [enemyShake, setEnemyShake] = useState(false);
  const [isInventoryOpen, setIsInventoryOpen] = useState(false);
  const [isEquipmentOpen, setIsEquipmentOpen] = useState(false);

  useEffect(() => {
    if (initialEnemy) {
      setEnemy(initialEnemy);
      setWinner(null);
      setIsPlayerTurn(true);
      setBattleLog([{ id: crypto.randomUUID(), message: `¡Un ${initialEnemy.enemyType} (${initialEnemy.enemyMood}) salvaje apareció!` }]);
    }
  }, [initialEnemy]);

  useEffect(() => {
    if (onRewardsCalculated && battleLog.some(l => l.message.includes('¡VICTORIA!'))) {
        const xpGained = 50;
        const codexGained = Math.floor(Math.random() * 16) + 10;
        const loot: (InventoryItem | EquipmentItem)[] = [];
        if (Math.random() < 0.8) loot.push({ ...{ id: 'material-wolf-pelt', nombre: 'Piel de Lobo', descripcion: 'Una piel de lobo común, útil para sastrería básica.', cantidad: 1 }, cantidad: 1 });
        if (Math.random() < 0.7) loot.push({ ...{ id: 'consumable-hp-potion-small', nombre: 'Poción de Curación Pequeña', descripcion: 'Una poción simple que restaura una pequeña cantidad de HP.', cantidad: 1 }, cantidad: 1 });
        if (Math.random() < 0.6) loot.push({ id: `loot-${crypto.randomUUID()}`, nombre: 'Daga de Recluta', stats: { 'Daño': '2-4', 'agilidad': '+1' }, type: 'arma', class: 'novice', rarity: 'common' });
        
        const rewards = { xpGained, codexGained, loot };
        onRewardsCalculated(rewards);
        
        addLog(`> ¡Has ganado ${xpGained} XP!`);
        addLog(`> ¡Has obtenido ${codexGained} Codex!`);
        rewards.loot.forEach(item => addLog(`> Botín: ¡Has encontrado ${item.nombre}!`));
    }
  }, [battleLog, onRewardsCalculated]);


  const addLog = useCallback((message: string) => {
    setBattleLog(prev => [{ id: crypto.randomUUID(), message }, ...prev]);
  }, []);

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
    setEnemy({ ...enemy, hp: newEnemyHp });
    triggerShake('enemy');

    if (newEnemyHp <= 0) {
      setWinner('player');
      addLog(`> ¡Has derrotado a ${enemy.name}! ¡VICTORIA!`);
      const xpGained = 50;
      const codexGained = Math.floor(Math.random() * 16) + 10;
      const loot: (InventoryItem | EquipmentItem)[] = [];
      if (Math.random() < 0.8) loot.push({ ...{ id: 'material-wolf-pelt', nombre: 'Piel de Lobo', descripcion: 'Una piel de lobo común, útil para sastrería básica.', cantidad: 1 }, cantidad: 1 });
      if (Math.random() < 0.7) loot.push({ ...{ id: 'consumable-hp-potion-small', nombre: 'Poción de Curación Pequeña', descripcion: 'Una poción simple que restaura una pequeña cantidad de HP.', cantidad: 1 }, cantidad: 1 });
      if (Math.random() < 0.6) loot.push({ id: `loot-${crypto.randomUUID()}`, nombre: 'Daga de Recluta', stats: { 'Daño': '2-4', 'agilidad': '+1' }, type: 'arma', class: 'novice', rarity: 'common' });
      
      onBattleEnd({ result: 'win', rewards: { xpGained, codexGained, loot } });

    } else {
      setIsPlayerTurn(false);
    }
  }, [isPlayerTurn, enemy, personaje, winner, onBattleEnd, addLog]);

  const handlePlayerDefend = () => {
    if (!isPlayerTurn || !enemy || winner) return;
    addLog('> Te preparas para el siguiente ataque.');
    setIsPlayerTurn(false);
  };

  const handleUseItem = (item: InventoryItem) => {
    if (!isPlayerTurn || !enemy || winner) return;
    onUseItem(item.id);
    addLog(`> Usas ${item.nombre}.`);
    setIsInventoryOpen(false);
    setIsPlayerTurn(false);
  }

  useEffect(() => {
    if (!isPlayerTurn && !winner && enemy && personaje) {
      const enemyTurnTimeout = setTimeout(() => {
        const damage = 1;
        addLog(`> ${enemy.name} te ataca e inflige ${damage} de daño.`);
        onPlayerTakeDamage(damage);
        triggerShake('player');
        setIsPlayerTurn(true);
      }, 1500);
      return () => clearTimeout(enemyTurnTimeout);
    }
  }, [isPlayerTurn, winner, enemy, personaje, onPlayerTakeDamage, addLog]);

  useEffect(() => {
    if (personaje.statsDerivadas.hpActual <= 0 && !winner) {
        setWinner('enemy');
        addLog('> Has sido derrotado. Fin del juego.');
        onBattleEnd({result: 'lose'});
    }
  }, [personaje.statsDerivadas.hpActual, onBattleEnd, winner, addLog]);

  if (!enemy || !initialEnemy) {
    return (
      <Card className="h-full flex flex-col items-center justify-center border-dashed border-primary/50 text-center bg-black/30 backdrop-blur-sm border-white/10">
        <CardHeader>
          <CardTitle className="text-2xl text-glow-primary">Arena de Batalla</CardTitle>
          <CardDescription>Esperando a un oponente...</CardDescription>
        </CardHeader>
        <CardContent>
          <Dices className="size-16 animate-pulse text-primary" />
          <p className="mt-4 text-muted-foreground">
            {isTrainingMode ? 'Usa el generador para invocar un enemigo de simulación.' : 'Usa el generador para invocar un enemigo.'}
          </p>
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


  return (
    <Card className="h-full flex flex-col bg-black/30 backdrop-blur-sm border-white/10">
      <CardContent className="p-2 md:p-4 flex-grow flex flex-col gap-2 min-h-0">
        <div className="flex flex-col md:flex-row gap-2 items-center justify-around">
          <CharacterCard character={playerForCard} isPlayer={true} shake={playerShake} />
          <CharacterCard character={enemy} isPlayer={false} shake={enemyShake} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <Collapsible className="md:block" defaultOpen={true}>
                <CollapsibleTrigger asChild className='md:hidden mb-2'>
                     <Button variant="outline" className="w-full">
                        <Bot className="mr-2" />
                        Ver Estrategia del Enemigo
                    </Button>
                </CollapsibleTrigger>
                <CollapsibleContent>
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
           <Button className="w-full" onClick={() => setEnemy(null)}>Finalizar Simulación</Button>
         </CardFooter>
      ) : (
        <CardFooter className="p-2 border-t border-border mt-auto">
            <div className='w-full grid grid-cols-2 gap-2'>
              <Button onClick={handlePlayerAttack} disabled={!isPlayerTurn || winner !== null} variant="destructive">
                <Swords className="mr-2" /> Atacar
              </Button>
              <Button onClick={handlePlayerDefend} disabled={!isPlayerTurn || winner !== null} variant="outline">
                <Shield className="mr-2" /> Defender
              </Button>
               <Sheet open={isInventoryOpen} onOpenChange={setIsInventoryOpen}>
                <SheetTrigger asChild>
                  <Button disabled={!isPlayerTurn || winner !== null} variant="secondary" className='w-full'>
                    <Backpack className="mr-2" /> Inventario
                  </Button>
                </SheetTrigger>
                <SheetContent className="w-full sm:w-[540px] flex flex-col">
                  <InventoryHub 
                    personaje={personaje}
                    onDropNovicePack={onDropNovicePack}
                    onUseItem={handleUseItem}
                    isTrainingMode={isTrainingMode}
                  />
                </SheetContent>
              </Sheet>
              <Sheet open={isEquipmentOpen} onOpenChange={setIsEquipmentOpen}>
                <SheetTrigger asChild>
                  <Button disabled={!isPlayerTurn || winner !== null} variant="secondary" className='w-full'>
                    <BarChart3 className="mr-2" /> Equipamiento
                  </Button>
                </SheetTrigger>
                <SheetContent className="w-full sm:w-[540px] flex flex-col">
                   <EquipmentHub 
                    personaje={personaje}
                    equipmentBonuses={equipmentBonuses}
                    onEquipItem={onEquipItem}
                    onUnequipItem={onUnequipItem}
                    onDropNoviceGear={onDropNoviceGear}
                    isTrainingMode={isTrainingMode}
                  />
                </SheetContent>
              </Sheet>
            </div>
        </CardFooter>
      )}
    </Card>
  );
}
