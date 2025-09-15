'use client';

import type { Player } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Heart, Zap } from 'lucide-react';
import Image from 'next/image';

type CharacterStatsProps = {
  player: Player;
};

export function CharacterStats({ player }: CharacterStatsProps) {
  const hpPercentage = (player.hp / player.maxHp) * 100;
  const manaPercentage = (player.mana / player.maxMana) * 100;

  return (
    <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
      <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-4">
        <Image
          src={player.avatarUrl}
          alt={player.name}
          width={64}
          height={64}
          className="rounded-full border-2 border-primary"
          data-ai-hint={player.imageHint}
        />
        <div className="w-full">
          <CardTitle className="text-2xl font-headline text-glow-primary">{player.name}</CardTitle>
          <p className="text-sm text-muted-foreground">Level {player.level} Sentinel</p>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="flex justify-between items-center mb-1">
            <div className="flex items-center gap-2 text-sm font-medium text-green-400">
              <Heart className="size-4" />
              <span>HP</span>
            </div>
            <span className="font-mono text-sm">{player.hp} / {player.maxHp}</span>
          </div>
          <Progress value={hpPercentage} className="h-2 [&>div]:bg-green-400" />
        </div>
        <div>
          <div className="flex justify-between items-center mb-1">
            <div className="flex items-center gap-2 text-sm font-medium text-blue-400">
              <Zap className="size-4" />
              <span>Energy</span>
            </div>
            <span className="font-mono text-sm">{player.mana} / {player.maxMana}</span>
          </div>
          <Progress value={manaPercentage} className="h-2 [&>div]:bg-blue-400" />
        </div>
      </CardContent>
    </Card>
  );
}
