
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
          height={200}
          className="w-full h-32 object-cover"
          data-ai-hint="japan landscape"
        />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
            <Image
              src={player.avatarUrl}
              alt={player.name}
              width={100}
              height={100}
              className="rounded-full border-4 border-background"
              data-ai-hint={player.imageHint}
            />
        </div>
      </CardHeader>
      <CardContent className="text-center pt-16 px-6 pb-6">
        <CardTitle className="text-2xl font-bold">{player.name}</CardTitle>
        <CardDescription className="text-base">"La Tejedora de Código"</CardDescription>
        <div className="flex items-center justify-center gap-2 mt-2">
          <Badge variant="secondary">Elfa del Código</Badge>
          <Badge variant="secondary">Maga</Badge>
        </div>
        <Button className="mt-4">Cambiar Avatar</Button>
      </CardContent>
    </Card>
  );
}

    