
'use client';

import { useState, useEffect } from 'react';
import type { Player, Enemy } from '@/lib/types';
import type { GenerateChallangeMoodOutput } from '@/ai/flows/generate-challange-mood';
import { BattleArena } from '@/components/battle-arena';
import { CharacterStats } from '@/components/character-stats';
import { EncounterGenerator } from '@/components/encounter-generator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, Swords, Shield, PlusCircle, Star } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useAuth } from './auth-provider';

const personajeSimulado = {
  nombre: "Aventurero",
  apodo: "La Tejedora de Código",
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
  avatarUrl: "https://picsum.photos/seed/human-mage/400/400",
  bannerUrl: "https://picsum.photos/seed/header-bg/600/128",
  imageHint: "human mage"
};

export function RpgDashboard() {
  const { user } = useAuth();
  const [personaje, setPersonaje] = useState(() => ({
      ...personajeSimulado,
      nombre: user?.displayName || personajeSimulado.nombre,
      avatarUrl: user?.photoURL || personajeSimulado.avatarUrl,
  }));
  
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
  
  // This effect now correctly prioritizes user's custom image over Google's default.
  useEffect(() => {
    if (user) {
      // Set name from Google profile if available
      const newName = user.displayName || personaje.nombre;
      
      // Set avatar from Google only if the current avatar is the default placeholder
      const isDefaultAvatar = personaje.avatarUrl.includes('picsum.photos');
      const newAvatar = (user.photoURL && isDefaultAvatar) ? user.photoURL : personaje.avatarUrl;

      setPersonaje(p => ({...p, nombre: newName, avatarUrl: newAvatar }));
      setPlayer(p => ({...p, name: newName, avatarUrl: newAvatar }));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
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
    <div className="container mx-auto p-4 md:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Columna Izquierda: Identidad y Progreso */}
        <aside className="lg:col-span-1 flex flex-col gap-8">
          <CharacterStats 
            player={personaje} 
            onNameChange={handleNameChange}
            onAvatarChange={handleAvatarChange}
            onBannerChange={handleBannerChange}
          />
          
          <Card className="bg-black/30 backdrop-blur-sm border-white/10">
            <CardHeader>
              <CardTitle className="text-xl">Nivel y Experiencia</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between items-center text-sm mb-1">
                  <span className="font-bold text-primary text-lg">Nivel {personaje.nivel}</span>
                </div>
                <Progress value={(personaje.xp / personaje.xpSiguienteNivel) * 100} className="h-4" />
                <p className="text-right text-xs text-muted-foreground mt-1">{personaje.xp} / {personaje.xpSiguienteNivel} XP</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-black/30 backdrop-blur-sm border-white/10">
            <CardContent className="p-4 flex flex-col gap-3">
              <Button className="w-full justify-start"><BookOpen className="mr-2"/> Inventario Completo</Button>
              <Button className="w-full justify-start"><Swords className="mr-2"/> Libro de Misiones</Button>
              <Button className="w-full justify-start"><Shield className="mr-2"/> Árbol de Habilidades</Button>
            </CardContent>
          </Card>
        </aside>

        {/* Columna Central: Atributos y Combate */}
        <div className="lg:col-span-1 flex flex-col gap-8">
          <Card className="bg-black/30 backdrop-blur-sm border-white/10">
            <CardHeader>
              <CardTitle>Atributos Primarios</CardTitle>
              <CardDescription>Puntos para Asignar: {personaje.puntosDisponibles}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {(Object.keys(personaje.atributos) as Array<keyof typeof personaje.atributos>).map((attr) => (
                <div key={attr} className="flex items-center justify-between p-2 rounded-md bg-secondary/30">
                  <span className="font-semibold">{attr}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-primary font-bold text-lg w-8 text-center">{personaje.atributos[attr]}</span>
                    <Button 
                      size="icon" 
                      className="size-7" 
                      disabled={personaje.puntosDisponibles === 0}
                      onClick={() => handleAttributeIncrease(attr)}
                    >
                      <PlusCircle className="size-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-black/30 backdrop-blur-sm border-white/10">
            <CardHeader>
              <CardTitle>Estadísticas Derivadas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between"><span>Puntos de Vida (HP):</span> <span className="font-mono">{personaje.statsDerivadas.hpActual} / {personaje.statsDerivadas.hpMax}</span></div>
                <div className="flex justify-between"><span>Puntos de Poder (PP):</span> <span className="font-mono">{personaje.statsDerivadas.ppActual} / {personaje.statsDerivadas.ppMax}</span></div>
                <div className="flex justify-between"><span>Daño de Ataque:</span> <span className="font-mono">{personaje.statsDerivadas.dañoMin} - {personaje.statsDerivadas.dañoMax}</span></div>
                <div className="flex justify-between"><span>Prob. de Crítico:</span> <span className="font-mono">{personaje.statsDerivadas.probCritico}%</span></div>
            </CardContent>
          </Card>

          <EncounterGenerator onEncounterGenerated={handleEncounterGenerated} />
          <BattleArena key={battleKey} player={player} enemy={enemy} onBattleEnd={handleBattleEnd} />
        </div>

        {/* Columna Derecha: Equipo y Logros */}
        <aside className="lg:col-span-1 flex flex-col gap-8">
           <Card className="bg-black/30 backdrop-blur-sm border-white/10">
            <CardHeader>
              <CardTitle>Equipo Equipado</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
             <TooltipProvider>
                {Object.entries(personaje.equipo).map(([slot, item]) => (
                  <Tooltip key={slot}>
                    <TooltipTrigger asChild>
                      <div className="flex items-center justify-between p-2 rounded-md bg-secondary/30 cursor-pointer">
                        <span className="capitalize font-semibold">{slot}:</span>
                        <span className="text-primary">{item.nombre}</span>
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="font-bold">{item.nombre}</p>
                      {Object.entries(item.stats).map(([stat, value]) => (
                        <p key={stat}>{stat}: {value}</p>
                      ))}
                    </TooltipContent>
                  </Tooltip>
                ))}
              </TooltipProvider>
            </CardContent>
          </Card>

          <Card className="bg-black/30 backdrop-blur-sm border-white/10">
            <CardHeader>
              <CardTitle>Logros Notables</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              {personaje.logros.map((logro, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <Star className="size-4 text-amber-400" />
                  <span>{logro}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
