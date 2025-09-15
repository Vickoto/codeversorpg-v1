'use client';

import { useState } from 'react';
import type { Player, Enemy } from '@/lib/types';
import type { GenerateChallangeMoodOutput } from '@/ai/flows/generate-challange-mood';
import { BattleArena } from '@/components/battle-arena';
import { CharacterStats } from '@/components/character-stats';
import { EncounterGenerator } from '@/components/encounter-generator';
import { StoryMode } from '@/components/story-mode';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const playerAvatar = PlaceHolderImages.find(img => img.id === 'player-avatar');
const enemyAvatar = PlaceHolderImages.find(img => img.id === 'enemy-avatar');

const initialPlayer: Player = {
  name: 'Sentinel',
  level: 1,
  hp: 100,
  maxHp: 100,
  mana: 50,
  maxMana: 50,
  avatarUrl: playerAvatar?.imageUrl || "https://picsum.photos/seed/player/400/400",
  imageHint: playerAvatar?.imageHint || "futuristic warrior",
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
      <header className="text-center mb-8">
        <h1 className="font-headline text-5xl md:text-7xl font-bold text-glow-primary tracking-widest">
          CODEVERSO RPG
        </h1>
        <p className="text-accent text-glow-accent">The Last Sentinel</p>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <aside className="lg:col-span-1 flex flex-col gap-8">
          <CharacterStats player={player} />
          <EncounterGenerator onEncounterGenerated={handleEncounterGenerated} />
          <StoryMode />
        </aside>

        <section className="lg:col-span-2">
          <BattleArena key={battleKey} player={player} enemy={enemy} onBattleEnd={handleBattleEnd} />
        </section>
      </div>
    </main>
  );
}
