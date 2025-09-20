
'use client';

import { useAuth } from '@/components/auth-provider';
import { GameHub } from '@/components/game-hub';
import { LoginPage } from '@/components/login-page';
import { Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { WelcomeGuide } from '@/components/welcome-guide';
import { getPlayerData, getCleanInitialPersonaje, updatePlayerData } from '@/lib/player-data';

export default function Home() {
  const { user, loading } = useAuth();
  const [showWelcomeGuide, setShowWelcomeGuide] = useState(false);
  const [initialPersonajeLoaded, setInitialPersonajeLoaded] = useState(false);

  useEffect(() => {
    if (user && !initialPersonajeLoaded) {
      const unsubscribe = getPlayerData(user.uid, (data) => {
        if (data && !data.haVistoGuiaHub) {
          setShowWelcomeGuide(true);
        }
        setInitialPersonajeLoaded(true);
        if (unsubscribe) unsubscribe();
      }, () => {
        setInitialPersonajeLoaded(true);
        if (unsubscribe) unsubscribe();
      });
      // La función de limpieza se devuelve para que se llame al desmontar.
      return () => {
        if(unsubscribe) unsubscribe();
      }
    } else if (!user && !loading) {
      setInitialPersonajeLoaded(true);
    }
  }, [user, loading, initialPersonajeLoaded]);


  const handleGuideComplete = () => {
     if (user) {
        getPlayerData(user.uid, (data) => {
            const personaje = data || getCleanInitialPersonaje(user.uid, user.displayName);
            if (!personaje.haVistoGuiaHub) {
                updatePlayerData(user.uid, { ...personaje, haVistoGuiaHub: true });
            }
        }, () => {
             const personaje = getCleanInitialPersonaje(user.uid, user.displayName);
             updatePlayerData(user.uid, { ...personaje, haVistoGuiaHub: true });
        });
    }
    setShowWelcomeGuide(false);
  };


  if (loading || !initialPersonajeLoaded) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="mt-4 text-lg">Cargando Codeverso...</p>
      </div>
    );
  }

  return (
    <main className="flex-grow flex flex-col items-center justify-center p-4">
       <WelcomeGuide isOpen={showWelcomeGuide} onGuideComplete={handleGuideComplete} onOpenChange={setShowWelcomeGuide}/>
       {user ? <GameHub onOpenGuide={() => setShowWelcomeGuide(true)} /> : <LoginPage />}
    </main>
  );
}
