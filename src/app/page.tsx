
'use client';

import { useState, useEffect, useCallback } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lock, Map, PlayCircle, Key } from 'lucide-react';
import Link from 'next/link';
import type { Personaje, InventoryItem } from '@/lib/types';
import { useAuth } from '@/components/auth-provider';
import { getPlayerData, updatePlayerData, getCleanInitialPersonaje } from '@/lib/player-data';
import { Loader2 } from 'lucide-react';
import { LoginPage } from '@/components/login-page';
import { useNotification } from '@/hooks/useNotification';
import { LOGROS } from '@/lib/data/logros/logros';

const chapters = [
  {
    id: 'prologue',
    title: 'Prólogo: El Eco en los Campos de Depuración',
    description: 'Comienza tu viaje en un entorno de simulación seguro. Aprende las bases, enfréntate a tus primeros bugs y forja la llave para el mundo real.',
    isLocked: false,
    unlockAchievement: null,
    requiredKeyId: null,
    link: '/prologue',
  },
  {
    id: 'chapter1',
    title: 'Capítulo 1: La Ciudad de Sintaxis',
    description: 'El verdadero viaje comienza. Explora la primera gran ciudad, únete al gremio de aventureros y enfréntate a una amenaza que se cierne sobre la capital.',
    isLocked: true,
    unlockAchievement: LOGROS.CHAPTER_1_UNLOCKED.id,
    requiredKeyId: 'key-chapter-1',
    link: '/chapter1', // Este enlace aún no existe
  },
];

export function WorldMap({ isTrainingMode = false }: { isTrainingMode?: boolean }) {
  const { user } = useAuth();
  const [personaje, setPersonaje] = useState<Personaje | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { notify } = useNotification();
  
  const handleUnlockChapter = useCallback((keyId: string, achievementId: string) => {
    setPersonaje(p => {
      if (!p) return null;

      const keyItem = p.inventario.objetosClave.find(item => item.id === keyId);

      if (!keyItem) {
        notify({ variant: 'destructive', title: 'Llave Requerida', description: 'No posees la llave para abrir este camino.' });
        return p;
      }
      
      const p_copy = JSON.parse(JSON.stringify(p));
      p_copy.inventario.objetosClave = p_copy.inventario.objetosClave.filter((item: InventoryItem) => item.id !== keyId);
      
      if (!p_copy.logros.includes(achievementId)) {
          p_copy.logros.push(achievementId);
      }
      
      notify({ title: "¡Camino Desbloqueado!", description: "La llave ha sido consumida y un nuevo capítulo de tu aventura comienza." });
      
      return p_copy;
    });
  }, [notify]);

  useEffect(() => {
    if (user) {
      setIsLoading(true);
      if (isTrainingMode) {
        try {
          const savedTrainingData = sessionStorage.getItem('trainingPersonaje');
          if (savedTrainingData) {
            setPersonaje(JSON.parse(savedTrainingData));
          } else {
            // Si no hay datos de simulación, cargamos los reales como base para crear una máscara
            getPlayerData(user.uid, (baseData) => {
               const clean = getCleanInitialPersonaje(user.uid, baseData?.nombre || user.displayName);
               setPersonaje(clean);
            }, () => {
               const clean = getCleanInitialPersonaje(user.uid, user.displayName);
               setPersonaje(clean);
            });
          }
        } catch (e) {
          console.error("Error al cargar personaje de simulación", e);
        }
        setIsLoading(false);
      } else {
        const unsubscribe = getPlayerData(user.uid, setPersonaje, () => {
            const clean = getCleanInitialPersonaje(user.uid, user.displayName);
            setPersonaje(clean);
            setIsLoading(false);
        });
        setIsLoading(false);
        return () => unsubscribe();
      }
    } else {
        setIsLoading(false);
    }
  }, [user, isTrainingMode]);
  
  useEffect(() => {
    if (personaje && !isLoading) {
      if (isTrainingMode) {
        sessionStorage.setItem('trainingPersonaje', JSON.stringify(personaje));
      } else {
        updatePlayerData(personaje.userId, personaje);
      }
    }
  }, [personaje, isLoading, isTrainingMode]);


  if (isLoading || !user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="mt-4 text-lg">Cargando Mapa del Mundo...</p>
      </div>
    );
  }
  
  if (!personaje) {
      return (
          <div className="flex min-h-screen flex-col items-center justify-center">
              <Loader2 className="h-16 w-16 animate-spin text-primary" />
              <p className="mt-4 text-lg">Inicializando aventurero...</p>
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
          const isChapterUnlocked = isTrainingMode || !chapter.unlockAchievement || personaje.logros.includes(chapter.unlockAchievement);
          const hasKey = chapter.requiredKeyId && personaje.inventario.objetosClave.some(item => item.id === chapter.requiredKeyId);

          const renderButton = () => {
              if (isChapterUnlocked) {
                  return (
                      <Link href={chapter.link} passHref className="w-full">
                         <Button className="w-full">
                            <PlayCircle className="mr-2" />
                            Comenzar Capítulo
                         </Button>
                      </Link>
                  );
              }
              if (hasKey) {
                   return (
                      <Button className="w-full" onClick={() => handleUnlockChapter(chapter.requiredKeyId!, chapter.unlockAchievement!)}>
                         <Key className="mr-2" />
                         Usar Llave
                      </Button>
                   );
              }
              return (
                  <Button className="w-full" disabled>
                      <Lock className="mr-2" />
                      Bloqueado
                  </Button>
              );
          }

          return (
            <Card key={chapter.id} className={`bg-black/30 backdrop-blur-sm border-white/10 transition-all duration-300 h-full flex flex-col ${!isChapterUnlocked && !hasKey ? 'opacity-50 cursor-not-allowed' : 'hover:border-primary transform hover:-translate-y-2'}`}>
              <CardHeader>
                <CardTitle className="text-3xl">{chapter.title}</CardTitle>
                <CardDescription className="text-base min-h-[50px]">
                  {chapter.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                {/* Placeholder */}
              </CardContent>
              <CardFooter>
                  {renderButton()}
              </CardFooter>
            </Card>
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
