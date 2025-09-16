
'use client';

import type { Player } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from './ui/button';
import { useAuth } from './auth-provider';
import { LogOut } from 'lucide-react';
import { getFirebaseInstances } from '@/lib/firebase';

type CharacterStatsProps = {
  player: {
    nombre: string;
    apodo: string;
    raza: string;
    clase: string;
    avatarUrl: string;
    imageHint: string;
  };
};

export function CharacterStats({ player }: CharacterStatsProps) {
  const { user } = useAuth();

  const handleSignOut = () => {
    const { auth } = getFirebaseInstances();
    auth.signOut();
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
        <CardTitle className="text-2xl font-bold">{user?.displayName || player.nombre}</CardTitle>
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
