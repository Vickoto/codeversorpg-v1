'use client';

import type { Player } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Heart, Zap, Pencil } from 'lucide-react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from './ui/button';

type CharacterStatsProps = {
  player: Player;
};

export function CharacterStats({ player }: CharacterStatsProps) {
  const hpPercentage = (player.hp / player.maxHp) * 100;
  const manaPercentage = (player.mana / player.maxMana) * 100;

  return (
    <Card className="bg-card/50 backdrop-blur-sm border-primary/20 overflow-hidden">
      <CardHeader className="p-0 relative">
        <Image
          src="https://picsum.photos/seed/japan-night/600/400"
          alt="Profile background"
          width={600}
          height={400}
          className="w-full h-32 object-cover"
          data-ai-hint="japan landscape"
        />
        <div className="absolute bottom-0 left-6 translate-y-1/2">
            <Image
              src={player.avatarUrl}
              alt={player.name}
              width={80}
              height={80}
              className="rounded-full border-4 border-background"
              data-ai-hint={player.imageHint}
            />
        </div>
      </CardHeader>
      <CardContent className="pt-16 p-6">
        <CardTitle className="text-xl font-bold">{player.name}</CardTitle>
        <div className="flex items-center gap-2 mt-1">
          <Badge variant="secondary" className="bg-primary/20 text-primary border-0">Arquitecto del Codeverso</Badge>
          <Button variant="ghost" size="icon" className="size-6 text-muted-foreground">
            <Pencil className="size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
