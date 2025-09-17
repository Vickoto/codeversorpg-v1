

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Player, Enemy, Personaje, EquipmentItem, EquipmentBonuses, RecalculatedStats } from '@/lib/types';
import type { GenerateChallangeMoodOutput } from '@/ai/flows/generate-challange-mood';
import { BattleArena } from '@/components/battle-arena';
import { CharacterSheet } from '@/components/character-sheet';
import { EncounterGenerator } from '@/components/encounter-generator';
import { useAuth } from './auth-provider';
import { Header } from './header';
import { EquipmentHub } from './equipment-hub';
import { getPlayerData, updatePlayerData } from '@/lib/player-data';
import { Loader2 } from 'lucide-react';
import { GameHub } from './game-hub';
import { InventoryHub } from './inventory-hub';
import { StalwartRecruitSet, VanguardRecruitSet, NOVICE_DAGGER, NOVICE_SHIELD, NOVICE_SWORD, RECRUIT_AMULET, RECRUIT_CLOAK, RECRUIT_RING, NOVICE_2H_SWORD, RECRUIT_PAULDRONS, RECRUIT_EARRINGS, VANGUARD_RECRUIT_GLOVES } from '@/lib/data/equipment/novice';
import { useToast } from '@/hooks/use-toast';

const getInitialPersonaje = (userId: string, displayName: string | null): Personaje => {
  const baseAtributos = {
    fuerza: 5,
    agilidad: 5,
    destreza: 5,
    inteligencia: 5,
    vitalidad: 5,
    constitucion: 5,
    suerte: 5,
  };
  return {
    userId: userId,
    nombre: displayName || "Aventurero",
    apodo: "El Tejedor de Código",
    raza: "Humano",
    clase: "Novato",
    nivel: 1,
    xp: 0,
    xpSiguienteNivel: 100,
    puntosDisponibles: 5,
    atributos: baseAtributos,
    statsDerivadas: {
      hpActual: 80 + (baseAtributos.vitalidad * 10),
      hpMax: 80 + (baseAtributos.vitalidad * 10),
      ppActual: 50, ppMax: 50,
      energiaActual: 90 + (baseAtributos.constitucion * 10),
      energiaMax: 90 + (baseAtributos.constitucion * 10),
      manaActual: 40 + (baseAtributos.inteligencia * 5),
      manaMax: 40 + (baseAtributos.inteligencia * 5),
      ataqueFisico: 10, ataqueMagico: 10,
      defensaFisica: 5, defensaMagica: 5,
      precision: 95, evasion: 5,
      velocidadAtaque: 1.0,
      probCritico: 5, dañoCritico: 150,
      pasos: 1 + Math.floor(baseAtributos.agilidad / 15),
    },
    equipo: {
      cabeza: null, pecho: null, arma: null, hombros: null, capa: null, 
      guantes: null, piernas: null, pies: null, escudo: null, armaDosManos: null,
      amuleto: null, anillo1: null, aretes: null,
    },
    inventario: {
      consumibles: [], materiales: [], objetosClave: [], equipamiento: [], otro: [],
    },
    logros: [],
    avatarUrl: "https://pub-af85324f993c4dfda354711174224aed.r2.dev/defaults/default-avatar.png",
    bannerUrl: "https://pub-af85324f993c4dfda354711174224aed.r2.dev/defaults/default-banner.png",
    imageHint: "human mage",
    haRecibidoEquipoNovato: false,
  };
};


type RpgDashboardProps = {
    view: 'battle' | 'character' | 'equipment' | 'hub' | 'inventory';
}

const recalculateStats = (personaje: Personaje): RecalculatedStats => {
    const newPersonaje = JSON.parse(JSON.stringify(personaje));

    const parseStat = (value: string | undefined): number => {
        if (!value) return 0;
        return parseInt(value.toString().replace('+', ''), 10) || 0;
    };
    
    const bonuses: EquipmentBonuses = {
        fuerza: 0, agilidad: 0, destreza: 0, inteligencia: 0, 
        vitalidad: 0, constitucion: 0, suerte: 0, defensaFisica: 0, defensaMagica: 0
    };

    const equipment = Object.values(newPersonaje.equipo).filter(item => item !== null) as EquipmentItem[];
    for (const item of equipment) {
        if (!item || !item.stats) continue;
        for (const [stat, value] of Object.entries(item.stats)) {
            const numericValue = parseStat(value as string);
            const lowerStat = stat.toLowerCase();

            if (lowerStat.includes('fuerza') || lowerStat.includes('str')) bonuses.fuerza += numericValue;
            else if (lowerStat.includes('agilidad') || lowerStat.includes('agi')) bonuses.agilidad += numericValue;
            else if (lowerStat.includes('destreza') || lowerStat.includes('dex')) bonuses.destreza += numericValue;
            else if (lowerStat.includes('inteligencia') || lowerStat.includes('int')) bonuses.inteligencia += numericValue;
            else if (lowerStat.includes('vitalidad') || lowerStat.includes('vit')) bonuses.vitalidad += numericValue;
            else if (lowerStat.includes('constitucion') || lowerStat.includes('con')) bonuses.constitucion += numericValue;
            else if (lowerStat.includes('suerte') || lowerStat.includes('luk')) bonuses.suerte += numericValue;
            else if (lowerStat.includes('defensa')) bonuses.defensaFisica += numericValue;
        }
    }

    const totalAtributos: { [key: string]: number } = {};
    for (const key in newPersonaje.atributos) {
        const attrKey = key as keyof Personaje['atributos'];
        totalAtributos[attrKey] = (newPersonaje.atributos[attrKey] || 0) + (bonuses[attrKey] || 0);
    }
    
    const newStatsDerivadas = { ...newPersonaje.statsDerivadas };

    newStatsDerivadas.hpMax = 80 + (totalAtributos.vitalidad * 10);
    if (newStatsDerivadas.hpActual > newStatsDerivadas.hpMax) {
        newStatsDerivadas.hpActual = newStatsDerivadas.hpMax;
    }
    newStatsDerivadas.manaMax = 40 + (totalAtributos.inteligencia * 5);
    newStatsDerivadas.energiaMax = 90 + (totalAtributos.constitucion * 10);

    newStatsDerivadas.ataqueFisico = 5 + Math.floor(totalAtributos.fuerza * 1.5);
    newStatsDerivadas.ataqueMagico = 5 + Math.floor(totalAtributos.inteligencia * 1.5);
    
    newStatsDerivadas.defensaFisica = Math.floor(totalAtributos.constitucion * 0.5) + bonuses.defensaFisica;
    newStatsDerivadas.defensaMagica = Math.floor(totalAtributos.inteligencia * 0.5);

    newStatsDerivadas.precision = 90 + Math.floor(totalAtributos.destreza * 0.5);
    newStatsDerivadas.evasion = 5 + Math.floor(totalAtributos.agilidad * 0.25);

    newStatsDerivadas.probCritico = 5 + Math.floor(totalAtributos.destreza * 0.3) + Math.floor(totalAtributos.suerte * 0.1);
    newStatsDerivadas.dañoCritico = 150 + Math.floor(totalAtributos.destreza * 0.5);

    newStatsDerivadas.velocidadAtaque = 1.0 + (totalAtributos.agilidad / 100);
    newStatsDerivadas.pasos = 1 + Math.floor(totalAtributos.agilidad / 15);

    return { stats: newStatsDerivadas, bonuses };
};


export function RpgDashboard({ view }: RpgDashboardProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [personaje, setPersonaje] = useState<Personaje | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [equipmentBonuses, setEquipmentBonuses] = useState<EquipmentBonuses>({
    fuerza: 0, agilidad: 0, destreza: 0, inteligencia: 0, vitalidad: 0, constitucion: 0, suerte: 0, defensaFisica: 0, defensaMagica: 0
  });

  const [playerForBattle, setPlayerForBattle] = useState<Player | null>(null);
  const [enemy, setEnemy] = useState<Enemy | null>(null);
  const [battleKey, setBattleKey] = useState(0);

  const performSideEffect = useCallback((sideEffect?: () => void) => {
    if (sideEffect) {
        sideEffect();
    }
  }, []);

  const sanitizeAndCleanupInventory = (playerData: Personaje): { sanitizedData: Personaje, wasChanged: boolean } => {
    let wasChanged = false;
    
    const sanitizedData = JSON.parse(JSON.stringify(playerData));

    if (!sanitizedData.inventario) {
        sanitizedData.inventario = { consumibles: [], materiales: [], objetosClave: [], equipamiento: [], otro: [] };
        wasChanged = true;
    }
    if (!sanitizedData.inventario.equipamiento) {
        sanitizedData.inventario.equipamiento = [];
        wasChanged = true;
    }
    if (!sanitizedData.inventario.otro) {
        sanitizedData.inventario.otro = [];
        wasChanged = true;
    }
    
    if (sanitizedData.haRecibidoEquipoNovato === undefined) {
      sanitizedData.haRecibidoEquipoNovato = false;
      wasChanged = true;
    }

    if (sanitizedData.statsDerivadas.velocidadAtaque === undefined) {
        sanitizedData.statsDerivadas.velocidadAtaque = 1.0;
        wasChanged = true;
    }

    const uniqueIds = new Set<string>();
    const newEquipamiento: EquipmentItem[] = [];
    const newOtro: EquipmentItem[] = [...sanitizedData.inventario.otro];

    for (const item of sanitizedData.inventario.equipamiento) {
        if (uniqueIds.has(item.id)) {
            newOtro.push(item);
            wasChanged = true;
        } else {
            uniqueIds.add(item.id);
            newEquipamiento.push(item);
        }
    }

    if (wasChanged) {
        sanitizedData.inventario.equipamiento = newEquipamiento;
        sanitizedData.inventario.otro = newOtro;
    }

    return { sanitizedData, wasChanged };
  }
  
  const updateAndRecalculate = useCallback((p: Personaje): Personaje => {
    const { stats, bonuses } = recalculateStats(p);
    setEquipmentBonuses(bonuses);
    return { ...p, statsDerivadas: stats };
  }, []);

  useEffect(() => {
    async function loadPlayerData() {
      if (user) {
        setIsLoading(true);
        let playerData = await getPlayerData(user.uid);
        let needsUpdate = false;

        if (!playerData) {
          playerData = getInitialPersonaje(user.uid, user.displayName);
          needsUpdate = true;
        }

        const { sanitizedData, wasChanged } = sanitizeAndCleanupInventory(playerData);
        if (wasChanged) {
            playerData = sanitizedData;
            needsUpdate = true;
        }

        const finalData = updateAndRecalculate(playerData);
        setPersonaje(finalData);

        if (needsUpdate) {
            await updatePlayerData(user.uid, finalData);
        }

        setIsLoading(false);
      } else {
          setIsLoading(false);
      }
    }
    loadPlayerData();
  }, [user, updateAndRecalculate]);
  
  useEffect(() => {
    if (personaje) {
      setPlayerForBattle({
        name: personaje.nombre,
        level: personaje.nivel,
        hp: personaje.statsDerivadas.hpActual,
        maxHp: personaje.statsDerivadas.hpMax,
        mana: personaje.statsDerivadas.ppActual,
        maxMana: personaje.statsDerivadas.ppMax,
        avatarUrl: personaje.avatarUrl,
        imageHint: personaje.imageHint,
      });
    }
  }, [personaje]);

  const updatePersonaje = useCallback((updatedData: Partial<Personaje> | ((p: Personaje) => Personaje), sideEffect?: () => void) => {
    setPersonaje(prevPersonaje => {
      if (!prevPersonaje) return null;
      let newPersonajeState = typeof updatedData === 'function' ? updatedData(prevPersonaje) : { ...prevPersonaje, ...updatedData };
      newPersonajeState = updateAndRecalculate(newPersonajeState);
      if (user) {
        updatePlayerData(user.uid, newPersonajeState);
      }
      if(sideEffect) {
          performSideEffect(sideEffect);
      }
      return newPersonajeState;
    });
  }, [user, performSideEffect, updateAndRecalculate]);

  const handleAttributeIncrease = (attr: keyof Personaje['atributos']) => {
    if (personaje && personaje.puntosDisponibles > 0) {
        updatePersonaje(p => ({
            ...p,
            puntosDisponibles: p.puntosDisponibles - 1,
            atributos: {
            ...p.atributos,
            [attr]: p.atributos[attr] + 1,
            },
        }));
    }
  };
  
  const handleNameChange = (newName: string) => {
    updatePersonaje(p => ({ ...p, nombre: newName }));
  };

  const handleApodoChange = (newApodo: string) => {
    updatePersonaje(p => ({ ...p, apodo: newApodo }));
  };

  const handleAvatarChange = (newUrl: string) => {
    updatePersonaje(p => ({ ...p, avatarUrl: newUrl }));
  }

  const handleBannerChange = (newUrl: string) => {
    updatePersonaje(p => ({ ...p, bannerUrl: newUrl }));
  }

  const handleDropNoviceGear = () => {
    if (!personaje) return;

    if (personaje.haRecibidoEquipoNovato) {
      toast({ title: "Paquete ya reclamado", description: "Lo siento, aventurero, pero ya se te entregó el paquete inicial." });
      return;
    }

    const noviceGear = [
      ...StalwartRecruitSet,
      ...VanguardRecruitSet,
      VANGUARD_RECRUIT_GLOVES,
      NOVICE_SWORD,
      NOVICE_DAGGER,
      NOVICE_2H_SWORD,
      NOVICE_SHIELD,
      RECRUIT_CLOAK,
      RECRUIT_RING,
      RECRUIT_AMULET,
      RECRUIT_PAULDRONS,
      RECRUIT_EARRINGS,
    ];
    
    let itemsToAdd: EquipmentItem[] = [];
    let itemsToBunker: EquipmentItem[] = [];

    const possessedItemIds = new Set([
        ...Object.values(personaje.equipo).filter(Boolean).map(item => item!.id),
        ...personaje.inventario.equipamiento.map(item => item.id),
        ...personaje.inventario.otro.map(item => item.id),
    ]);

    for(const item of noviceGear) {
        if(possessedItemIds.has(item.id)) {
            itemsToBunker.push(item);
        } else {
            itemsToAdd.push(item);
        }
    }
    
    updatePersonaje(p => ({
        ...p,
        inventario: {
            ...p.inventario,
            equipamiento: [...p.inventario.equipamiento, ...itemsToAdd],
            otro: [...p.inventario.otro, ...itemsToBunker]
        },
        haRecibidoEquipoNovato: true,
    }), () => {
        if (itemsToAdd.length > 0) {
            toast({ title: "¡Equipo Forjado!", description: `${itemsToAdd.length} nuevas piezas de equipo de novato añadidas a tu reserva.` });
        } else {
            toast({ title: "Arsenal Completo", description: `Ya tenías todo el equipo de novato. Los duplicados se enviaron al búnker.` });
        }
    });
  };


  const handleUnequipItem = (slot: keyof Personaje['equipo']) => {
    updatePersonaje(p => {
      const itemToUnequip = p.equipo[slot];
      if (!itemToUnequip) return p;

      const newEquipo = { ...p.equipo, [slot]: null };
      const newInventory = [...p.inventario.equipamiento, itemToUnequip];

      return {
        ...p,
        equipo: newEquipo,
        inventario: {
          ...p.inventario,
          equipamiento: newInventory,
        }
      }
    });
  };

  const handleEquipItem = (itemToEquip: EquipmentItem, slot: keyof Personaje['equipo']) => {
    let sideEffect: (() => void) | undefined;
    
    updatePersonaje(p => {
        let newP = { ...p };
        const newEquipo = { ...newP.equipo };
        const newInventory = [...newP.inventario.equipamiento.filter(i => i.id !== itemToEquip.id)];
        const currentEquippedItem = newP.equipo[slot];
        
        if (currentEquippedItem) {
            newInventory.push(currentEquippedItem);
        }
        
        newEquipo[slot] = itemToEquip;

        if (itemToEquip.type === 'armaDosManos') {
            let unequipped: string[] = [];
            if (newEquipo.arma) {
                unequipped.push(newEquipo.arma.nombre);
                newInventory.push(newEquipo.arma);
                newEquipo.arma = null;
            }
            if (newEquipo.escudo) {
                unequipped.push(newEquipo.escudo.nombre);
                newInventory.push(newEquipo.escudo);
                newEquipo.escudo = null;
            }
            if (unequipped.length > 0) {
                sideEffect = () => toast({ title: "Manos Ocupadas", description: `Se guardó ${unequipped.join(' y ')} en la reserva.` });
            }
        } else if (itemToEquip.type === 'arma' || itemToEquip.type === 'escudo') {
            if (newEquipo.armaDosManos) {
                const unequippedName = newEquipo.armaDosManos.nombre;
                sideEffect = () => toast({ title: "Arma a dos manos guardada", description: `Se guardó ${unequippedName} en la reserva.` });
                newInventory.push(newEquipo.armaDosManos);
                newEquipo.armaDosManos = null;
            }
        }

        newP = {
            ...newP,
            equipo: newEquipo,
            inventario: {
                ...newP.inventario,
                equipamiento: newInventory,
            }
        };
        
        return newP;
    }, sideEffect);

  };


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
    if (personaje) {
        if (result === 'win') {
            const newXp = personaje.xp + 50;
            const newLogro = "Derrotó a un Oponente";
            const didLevelUp = newXp >= personaje.xpSiguienteNivel;

            updatePersonaje(p => {
                const levelledUpP = {
                    ...p,
                    xp: didLevelUp ? newXp - p.xpSiguienteNivel : newXp,
                    nivel: didLevelUp ? p.nivel + 1 : p.nivel,
                    xpSiguienteNivel: didLevelUp ? p.xpSiguienteNivel * 1.5 : p.xpSiguienteNivel,
                    puntosDisponibles: didLevelUp ? p.puntosDisponibles + 3 : p.puntosDisponibles,
                    logros: p.logros.includes(newLogro) ? p.logros : [...p.logros, newLogro],
                };
                
                // Recalcular stats después de subir de nivel para obtener los nuevos máximos
                const { stats: newMaxStats } = recalculateStats(levelledUpP);

                levelledUpP.statsDerivadas = {
                  ...newMaxStats,
                  // Restaurar todo al máximo si se sube de nivel
                  hpActual: didLevelUp ? newMaxStats.hpMax : p.statsDerivadas.hpActual,
                  energiaActual: didLevelUp ? newMaxStats.energiaMax : p.statsDerivadas.energiaActual,
                  manaActual: didLevelUp ? newMaxStats.manaMax : p.statsDerivadas.manaActual,
                };
                
                // Si no subió de nivel, solo restaurar HP
                if (!didLevelUp) {
                    levelledUpP.statsDerivadas.hpActual = p.statsDerivadas.hpMax;
                }

                return levelledUpP;
            });

        } else {
             updatePersonaje(p => ({ ...p, statsDerivadas: {...p.statsDerivadas, hpActual: p.statsDerivadas.hpMax }}));
        }
    }
  };
  
  if (isLoading || !personaje || !playerForBattle) {
     return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="mt-4 text-lg">Cargando datos del aventurero...</p>
      </div>
    );
  }


  const renderView = () => {
    switch(view) {
        case 'character':
            return (
              <CharacterSheet 
                personaje={personaje}
                equipmentBonuses={equipmentBonuses}
                onAttributeIncrease={handleAttributeIncrease}
                onAvatarChange={handleAvatarChange}
                onBannerChange={handleBannerChange}
                onNameChange={handleNameChange}
                onApodoChange={handleApodoChange}
              />
            );
        case 'equipment':
            return <EquipmentHub personaje={personaje} equipmentBonuses={equipmentBonuses} onEquipItem={handleEquipItem} onUnequipItem={handleUnequipItem} onDropNoviceGear={handleDropNoviceGear} />;
        case 'hub':
            return <GameHub />;
        case 'inventory':
            return <InventoryHub personaje={personaje} />;
        case 'battle':
        default:
            return (
                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <aside className="lg:col-span-1 flex flex-col gap-8">
                        <EncounterGenerator onEncounterGenerated={handleEncounterGenerated} />
                    </aside>
                    <div className="lg:col-span-2 flex flex-col gap-8">
                        <BattleArena key={battleKey} player={playerForBattle} enemy={enemy} onBattleEnd={handleBattleEnd} />
                    </div>
                </div>
            );
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header 
        personaje={personaje}
        onNameChange={handleNameChange}
        onApodoChange={handleApodoChange}
        onAvatarChange={handleAvatarChange}
        onBannerChange={handleBannerChange}
      />
      <main className="container mx-auto p-4 md:p-8 flex-grow">
        {renderView()}
      </main>
    </div>
  );
}
