
'use client';

import { useState } from 'react';
import type { Player } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from './ui/button';
import { useAuth } from './auth-provider';
import { LogOut, Pencil, Save } from 'lucide-react';
import { getFirebaseInstances } from '@/lib/firebase';
import { Input } from './ui/input';

type CharacterStatsProps = {
  player: {
    nombre: string;
    apodo: string;
    raza: string;
    clase: string;
    avatarUrl: string;
    imageHint: string;
  };
  onNameChange: (newName: string) => void;
};

export function CharacterStats({ player, onNameChange }: CharacterStatsProps) {
  const { user } = useAuth();
  const [isEditingName, setIsEditingName] = useState(false);
  const [name, setName] = useState(player.nombre);

  const handleSignOut = () => {
    const { auth } = getFirebaseInstances();
    auth.signOut();
  };

  const handleSaveName = () => {
    onNameChange(name);
    setIsEditingName(false);
  };

  return (
    <Card className="overflow-hidden bg-black/30 backdrop-blur-sm border-white/10">
      <CardHeader className="p-0 relative h-32">
        <Image
          src="https://picsum.photos/seed/header-bg/600/128"
          alt="Profile background"
          fill
          className="object-cover"
          data-ai-hint="fantasy landscape"
        />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
            <div className="relative size-24">
              <Image
                src={user?.photoURL || player.avatarUrl}
                alt={user?.displayName || player.nombre}
                fill
                className="rounded-full border-4 border-background object-cover"
                data-ai-hint={player.imageHint}
              />
            </div>
        </div>
      </CardHeader>
      <CardContent className="text-center pt-16 px-6 pb-6">
        {isEditingName ? (
            <div className="flex items-center gap-2">
              <Input 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="text-2xl font-bold text-center"
              />
              <Button size="icon" onClick={handleSaveName}>
                <Save />
              </Button>
            </div>
        ) : (
          <div className="flex items-center justify-center gap-2">
            <CardTitle className="text-2xl font-bold">{name}</CardTitle>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setIsEditingName(true)}>
                <Pencil className="size-4" />
            </Button>
          </div>
        )}
        <CardDescription className="text-base">"{player.apodo}"</CardDescription>
        <div className="flex items-center justify-center gap-2 mt-2">
          <Badge variant="secondary">{player.raza}</Badge>
          <Badge variant="secondary">{player.clase}</Badge>
        </div>
        <div className="flex gap-2 mt-4 justify-center">
            <Button>Cambiar Avatar</Button>
            <Button variant="outline" size="icon" onClick={handleSignOut} title="Cerrar Sesión">
                <LogOut />
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
