
'use client';

import { useState, useEffect } from 'react';
import type { Player, Enemy, Personaje } from '@/lib/types';
import type { GenerateChallangeMoodOutput } from '@/ai/flows/generate-challange-mood';
import { BattleArena } from '@/components/battle-arena';
import { CharacterSheet } from '@/components/character-sheet';
import { EncounterGenerator } from '@/components/encounter-generator';
import { useAuth } from './auth-provider';
import { Header } from './header';

const personajeSimulado: Personaje = {
  nombre: "Aventurero",
  apodo: "El Tejedor de Código",
  raza: "Humano",
  clase: "Mago",
  nivel: 8,
  xp: 150,
  xpSiguienteNivel: 400,
  puntosDisponibles: 3,
  atributos: {
    VIT: 12,
    STR: 8,
    AGI: 14,
    INT: 22,
    DEX: 15,
    CON: 10,
    LUK: 13,
  },
  statsDerivadas: {
    hpActual: 110,
    hpMax: 150,
    ppActual: 100,
    ppMax: 100,
    dañoMin: 30,
    dañoMax: 55,
    probCritico: 5,
  },
  equipo: {
    cabeza: { nombre: "Capucha de Iniciado", stats: { INT: "+2" } },
    torso: { nombre: "Túnica de Tejido Rúnico", stats: { VIT: "+5" } },
    arma: { nombre: "Vara de Cristal", stats: { "Daño Mágico": "+10" } },
  },
  logros: [
    "Maestro de Python: Nivel 1 Derrotado",
    "Acceso a la Ciudad de Sintaxis: CONCEDIDO",
    "Asesino de Goblins",
  ],
  avatarUrl: "https://pub-af85324f993c4dfda354711174224aed.r2.dev/defaults/default_avatar.png",
  bannerUrl: "https://pub-af85324f993c4dfda354711174224aed.r2.dev/defaults/default_banner.png",
  imageHint: "human mage"
};

type RpgDashboardProps = {
    view: 'battle' | 'character';
}

export function RpgDashboard({ view }: RpgDashboardProps) {
  const { user } = useAuth();
  
  const [personaje, setPersonaje] = useState<Personaje>(() => {
    const initialName = user?.displayName || personajeSimulado.nombre;
    const initialAvatar = user?.photoURL || personajeSimulado.avatarUrl;
    return {
      ...personajeSimulado,
      nombre: initialName,
      avatarUrl: initialAvatar,
    };
  });
  
  const [player, setPlayer] = useState<Player>({
    name: personaje.nombre,
    level: personaje.nivel,
    hp: personaje.statsDerivadas.hpActual,
    maxHp: personaje.statsDerivadas.hpMax,
    mana: 100,
    maxMana: 100,
    avatarUrl: personaje.avatarUrl,
    imageHint: personaje.imageHint,
  });

  const [enemy, setEnemy] = useState<Enemy | null>(null);
  const [battleKey, setBattleKey] = useState(0);
  
 useEffect(() => {
    if (user) {
      setPersonaje(p => ({
        ...p,
        nombre: user.displayName || p.nombre,
        // We only set the Google avatar if the current avatar is the default one
        avatarUrl: p.avatarUrl === "https://pub-af85324f993c4dfda354711174224aed.r2.dev/defaults/default_avatar.png" && user.photoURL ? user.photoURL : p.avatarUrl
      }));
       setPlayer(p => ({
        ...p,
        name: user.displayName || p.name,
        avatarUrl: p.avatarUrl === "https://pub-af85324f993c4dfda354711174224aed.r2.dev/defaults/default_avatar.png" && user.photoURL ? user.photoURL : p.avatarUrl
      }));
    }
  }, [user]);


  const handleAttributeIncrease = (attr: keyof typeof personaje.atributos) => {
    if (personaje.puntosDisponibles > 0) {
      setPersonaje(prevPersonaje => ({
        ...prevPersonaje,
        puntosDisponibles: prevPersonaje.puntosDisponibles - 1,
        atributos: {
          ...prevPersonaje.atributos,
          [attr]: prevPersonaje.atributos[attr] + 1,
        },
      }));
    }
  };
  
  const handleNameChange = (newName: string) => {
    setPersonaje(prev => ({...prev, nombre: newName}));
    setPlayer(prev => ({...prev, name: newName}));
  };

  const handleAvatarChange = (newUrl: string) => {
    setPersonaje(prev => ({...prev, avatarUrl: newUrl}));
    setPlayer(prev => ({...prev, avatarUrl: newUrl}));
  }

  const handleBannerChange = (newUrl: string) => {
    setPersonaje(prev => ({...prev, bannerUrl: newUrl}));
  }

  const handleEncounterGenerated = (encounterData: GenerateChallangeMoodOutput) => {
    const enemyMaxHp = 50 + encounterData.specialCharacteristics.length * 10;
    setEnemy({
      ...encounterData,
      id: crypto.randomUUID(),
      name: encounterData.enemyType,
      hp: enemyMaxHp,
      maxHp: enemyMaxHp,
      avatarUrl: `https://picsum.photos/seed/${encounterData.enemyType}/400/400`,
      imageHint: "robot monster",
    });
    setBattleKey(prev => prev + 1);
  };

  const handleBattleEnd = (result: 'win' | 'lose') => {
    if (result === 'win') {
      setPlayer(p => ({ ...p, level: p.level + 1 }));
    } else {
      setPlayer(p => ({ ...p, hp: p.maxHp, mana: p.maxMana }));
    }
  };

  const renderView = () => {
    switch(view) {
        case 'character':
            return <CharacterSheet personaje={personaje} onAttributeIncrease={handleAttributeIncrease} />;
        case 'battle':
        default:
            return (
                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <aside className="lg:col-span-1 flex flex-col gap-8">
                        <EncounterGenerator onEncounterGenerated={handleEncounterGenerated} />
                    </aside>
                    <div className="lg:col-span-2 flex flex-col gap-8">
                        <BattleArena key={battleKey} player={player} enemy={enemy} onBattleEnd={handleBattleEnd} />
                    </div>
                </div>
            );
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header 
        player={personaje}
        onNameChange={handleNameChange}
        onAvatarChange={handleAvatarChange}
        onBannerChange={handleBannerChange}
      />
      <main className="container mx-auto p-4 md:p-8 flex-grow">
        {renderView()}
      </main>
    </div>
  );
}
