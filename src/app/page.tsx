
'use client';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lock, Map, PlayCircle } from 'lucide-react';
import Link from 'next/link';
import type { Personaje } from '@/lib/types';
import { useAuth } from '@/components/auth-provider';
import { getPlayerData, getCleanInitialPersonaje } from '@/lib/player-data';
import { Loader2 } from 'lucide-react';
import { LoginPage } from '@/components/login-page';

const chapters = [
  {
    id: 'prologue',
    title: 'Prólogo: El Eco en los Campos de Depuración',
    description: 'Comienza tu viaje en un entorno de simulación seguro. Aprende las bases, enfréntate a tus primeros bugs y forja la llave para el mundo real.',
    isLocked: false,
    requiredItemId: null,
    link: '/prologue',
  },
  {
    id: 'chapter1',
    title: 'Capítulo 1: La Ciudad de Sintaxis',
    description: 'El verdadero viaje comienza. Explora la primera gran ciudad, únete al gremio de aventureros y enfréntate a una amenaza que se cierne sobre la capital.',
    isLocked: true,
    requiredItemId: 'key-chapter-1',
    link: '/chapter1', // Este enlace aún no existe
  },
];

export function WorldMap({ isTrainingMode = false }: { isTrainingMode?: boolean }) {
  const { user } = useAuth();
  const [personaje, setPersonaje] = useState<Personaje | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user) {
      getPlayerData(user.uid).then(data => {
        setPersonaje(data || getCleanInitialPersonaje(user.uid, user.displayName));
        setIsLoading(false);
      });
    } else {
        setIsLoading(false);
    }
  }, [user]);

  if (isLoading || !user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="mt-4 text-lg">Cargando Mapa del Mundo...</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto p-4 md:p-8">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-glow-primary tracking-wider flex items-center justify-center gap-4">
            <Map/> Mapa del Mundo
        </h1>
        <p className="text-xl text-muted-foreground mt-2">Tu saga está a punto de comenzar.</p>
      </div>

      <div className="space-y-8">
        {chapters.map(chapter => {
          const isChapterLocked = isTrainingMode ? false : chapter.isLocked && !personaje.inventario.objetosClave.some(item => item.id === chapter.requiredItemId);

          const cardContent = (
            <Card className={`bg-black/30 backdrop-blur-sm border-white/10 transition-all duration-300 h-full flex flex-col ${isChapterLocked ? 'opacity-50 cursor-not-allowed' : 'hover:border-primary transform hover:-translate-y-2'}`}>
              <CardHeader>
                <CardTitle className="text-3xl">{chapter.title}</CardTitle>
                <CardDescription className="text-base min-h-[50px]">
                  {chapter.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                {/* Placeholder for future content like images or key locations */}
              </CardContent>
              <CardFooter>
                <Button className="w-full" disabled={isChapterLocked}>
                  {isChapterLocked ? <Lock className="mr-2" /> : <PlayCircle className="mr-2" />}
                  {isChapterLocked ? 'Bloqueado' : 'Comenzar Capítulo'}
                </Button>
              </CardFooter>
            </Card>
          );

          if (isChapterLocked) {
            return <div key={chapter.id}>{cardContent}</div>;
          }

          return (
            <Link href={chapter.link} key={chapter.id} passHref>
              {cardContent}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default function Home() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="mt-4 text-lg">Cargando Codeverso...</p>
      </div>
    );
  }

  return (
    <main className="flex-grow flex flex-col items-center justify-center">
      {user ? <WorldMap /> : <LoginPage />}
    </main>
  );
}
