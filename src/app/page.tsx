
'use client';

import { useState } from 'react';
import type { Player, Enemy } from '@/lib/types';
import type { GenerateChallangeMoodOutput } from '@/ai/flows/generate-challange-mood';
import { BattleArena } from '@/components/battle-arena';
import { CharacterStats } from '@/components/character-stats';
import { EncounterGenerator } from '@/components/encounter-generator';
import { StoryMode } from '@/components/story-mode';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Gem } from 'lucide-react';
import { Progress } from '@/components/ui/progress';


const playerAvatar = PlaceHolderImages.find(img => img.id === 'player-avatar');
const enemyAvatar = PlaceHolderImages.find(img => img.id === 'enemy-avatar');

const initialPlayer: Player = {
  name: 'CODE MASTER VICKOTO',
  level: 1,
  hp: 100,
  maxHp: 100,
  mana: 100,
  maxMana: 100,
  avatarUrl: 'https://picsum.photos/seed/rebel-princess/400/400',
  imageHint: 'rebel princess',
};

export default function Home() {
  const [player, setPlayer] = useState<Player>(initialPlayer);
  const [enemy, setEnemy] = useState<Enemy | null>(null);
  const [battleKey, setBattleKey] = useState(0);

  const handleEncounterGenerated = (encounterData: GenerateChallangeMoodOutput) => {
    const enemyMaxHp = 50 + encounterData.specialCharacteristics.length * 10;
    setEnemy({
      ...encounterData,
      id: crypto.randomUUID(),
      name: encounterData.enemyType,
      hp: enemyMaxHp,
      maxHp: enemyMaxHp,
      avatarUrl: enemyAvatar?.imageUrl || `https://picsum.photos/seed/${encounterData.enemyType}/400/400`,
      imageHint: enemyAvatar?.imageHint || "robot monster",
    });
    setBattleKey(prev => prev + 1); // Reset battle arena
  };

  const handleBattleEnd = (result: 'win' | 'lose') => {
    if (result === 'win') {
      setPlayer(p => ({ ...p, level: p.level + 1 }));
    } else {
      setPlayer(p => ({ ...p, hp: p.maxHp, mana: p.maxMana })); // Reset on loss
    }
  };

  return (
    <main className="container mx-auto p-4 md:p-8">
      <header className="mb-8">
        <h1 className="font-headline text-3xl md:text-4xl font-bold text-glow-primary">
          ¡Bienvenido de nuevo, {player.name}!
        </h1>
        <p className="text-muted-foreground">Tu odisea de programación continúa. ¿Qué aventura te espera hoy?</p>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 flex flex-col gap-8">
          <StoryMode />
          <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-card/50 backdrop-blur-sm border-primary/20 overflow-hidden">
                <CardHeader className="p-0">
                  <Image src="https://picsum.photos/seed/history/600/400" alt="Modo Historia" width={600} height={400} className="w-full h-40 object-cover" data-ai-hint="fantasy castle" />
                </CardHeader>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold">Modo Historia</h3>
                  <p className="text-muted-foreground mt-2 mb-4">Explora lenguajes como reinos únicos con lecciones y desafíos temáticos.</p>
                  <Button variant="link" className="p-0 h-auto text-primary hover:text-primary/80">
                    Entrar al Portal <ArrowRight className="ml-2 size-4" />
                  </Button>
                </CardContent>
              </Card>
              <EncounterGenerator onEncounterGenerated={handleEncounterGenerated} />
          </div>
           <BattleArena key={battleKey} player={player} enemy={enemy} onBattleEnd={handleBattleEnd} />
        </div>

        <aside className="lg:col-span-1 flex flex-col gap-8">
          <CharacterStats player={player} />
          
           <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
            <CardHeader>
              <CardTitle className="text-xl">Estadísticas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between items-center text-sm">
                  <span>Nivel</span>
                  <span className="font-bold text-primary text-lg">1</span>
                </div>
                <Progress value={(0/100)*100} className="h-2 mt-1" />
                <p className="text-right text-xs text-muted-foreground mt-1">0 / 100 XP</p>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span>Fichas Míticas</span>
                <div className="flex items-center gap-2 font-bold text-primary text-lg">
                  <Gem className="size-4" />
                  <span>0</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
            <CardHeader>
              <CardTitle className="text-xl">Títulos Destacados</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <Badge variant="outline" className="border-primary text-primary">Programador Novato</Badge>
              <Badge variant="outline" className="border-primary text-primary">Arquitecto del Codeverso</Badge>
            </CardContent>
          </Card>
        </aside>
      </div>
    </main>
  );
}
