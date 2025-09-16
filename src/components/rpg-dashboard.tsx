
'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Player, Enemy, Personaje, EquipmentItem } from '@/lib/types';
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

const getInitialPersonaje = (userId: string, displayName: string | null, photoURL: string | null): Personaje => ({
  userId: userId,
  nombre: displayName || "Aventurero",
  apodo: "El Tejedor de Código",
  raza: "Humano",
  clase: "Mago",
  nivel: 1,
  xp: 0,
  xpSiguienteNivel: 100,
  puntosDisponibles: 5,
  atributos: {
    VIT: 10, STR: 10, AGI: 10, INT: 10, DEX: 10, CON: 10, LUK: 10,
  },
  statsDerivadas: {
    hpActual: 100, hpMax: 100, ppActual: 50, ppMax: 50, dañoMin: 5, dañoMax: 10, probCritico: 5,
  },
  equipo: {
    cabeza: null,
    pecho: null,
    arma: null,
    hombros: null, 
    capa: null, 
    guantes: null, 
    piernas: null, 
    pies: null, 
    escudo: null, 
    armaDosManos: null,
    amuleto: null, 
    anillo1: null, 
    aretes: null,
  },
  inventario: {
    consumibles: [],
    materiales: [],
    objetosClave: [],
    equipamiento: [],
    otro: [],
  },
  logros: [],
  avatarUrl: photoURL || "https://pub-af85324f993c4dfda354711174224aed.r2.dev/defaults/default-avatar.png",
  bannerUrl: "https://picsum.photos/seed/default-banner/1600/400",
  imageHint: "human mage",
});


type RpgDashboardProps = {
    view: 'battle' | 'character' | 'equipment' | 'hub' | 'inventory';
}

export function RpgDashboard({ view }: RpgDashboardProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [personaje, setPersonaje] = useState<Personaje | null>(null);
  const [isLoading, setIsLoading] = useState(true);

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
    const sanitizedData = { ...playerData };
    
    // Ensure inventory structure is correct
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


    const uniqueItemIds = new Set<string>();
    const sanitizedEquipamiento: EquipmentItem[] = [];
    const duplicatesToMove: EquipmentItem[] = [];

    [...sanitizedData.inventario.equipamiento, ...sanitizedData.inventario.otro].forEach(item => {
        if (!uniqueItemIds.has(item.id)) {
            uniqueItemIds.add(item.id);
            sanitizedEquipamiento.push(item);
        } else {
            duplicatesToMove.push(item);
        }
    });

    const finalEquipamiento = sanitizedEquipamiento.filter(item => !Object.values(sanitizedData.equipo).some(equipped => equipped && equipped.id === item.id));
    const finalOtro = duplicatesToMove;
    
    // This logic is complex, let's simplify: find duplicates in equipamiento and move them to otro.
    const uniqueIdsInEquipamiento = new Set<string>();
    const newEquipamiento: EquipmentItem[] = [];
    const newOtro: EquipmentItem[] = [...sanitizedData.inventario.otro];

    for (const item of sanitizedData.inventario.equipamiento) {
        if (uniqueIdsInEquipamiento.has(item.id)) {
            newOtro.push(item);
            wasChanged = true;
        } else {
            uniqueIdsInEquipamiento.add(item.id);
            newEquipamiento.push(item);
        }
    }

    if (wasChanged) {
        sanitizedData.inventario.equipamiento = newEquipamiento;
        sanitizedData.inventario.otro = newOtro;
    }


    return { sanitizedData, wasChanged };
  }

  useEffect(() => {
    async function loadPlayerData() {
      if (user) {
        setIsLoading(true);
        let playerData = await getPlayerData(user.uid);
        let needsUpdate = false;

        if (!playerData) {
          playerData = getInitialPersonaje(user.uid, user.displayName, user.photoURL);
          needsUpdate = true;
        }

        const { sanitizedData, wasChanged } = sanitizeAndCleanupInventory(playerData);
        if (wasChanged) {
            playerData = sanitizedData;
            needsUpdate = true;
        }

        setPersonaje(playerData);

        if (needsUpdate) {
            await updatePlayerData(user.uid, playerData);
        }

        setIsLoading(false);
      } else {
          setIsLoading(false);
      }
    }
    loadPlayerData();
  }, [user]);
  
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

  const updatePersonaje = useCallback((updatedData: Partial<Personaje> | ((p: Personaje) => Partial<Personaje>), sideEffect?: () => void) => {
    setPersonaje(prevPersonaje => {
      if (!prevPersonaje) return null;
      const changes = typeof updatedData === 'function' ? updatedData(prevPersonaje) : updatedData;
      const newPersonajeState = { ...prevPersonaje, ...changes };
      if (user) {
        updatePlayerData(user.uid, newPersonajeState);
      }
      
      // The side effect is now called outside the setState, in the calling function.
      // This was causing a re-render issue with toasts.
      // We will leave the hook here in case we need it for other purposes.
      performSideEffect(sideEffect);

      return newPersonajeState;
    });
  }, [user, performSideEffect]);

  const handleAttributeIncrease = (attr: keyof Personaje['atributos']) => {
    if (personaje && personaje.puntosDisponibles > 0) {
        updatePersonaje({
            puntosDisponibles: personaje.puntosDisponibles - 1,
            atributos: {
            ...personaje.atributos,
            [attr]: personaje.atributos[attr] + 1,
            },
        });
    }
  };
  
  const handleNameChange = (newName: string) => {
    updatePersonaje({ nombre: newName });
  };

  const handleApodoChange = (newApodo: string) => {
    updatePersonaje({ apodo: newApodo });
  };

  const handleAvatarChange = (newUrl: string) => {
    updatePersonaje({ avatarUrl: newUrl });
  }

  const handleBannerChange = (newUrl: string) => {
    updatePersonaje({ bannerUrl: newUrl });
  }

  const handleDropNoviceGear = () => {
    if (!personaje) return;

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

    let newItemsCount = 0;
    let duplicateItemsCount = 0;

    const { updatedPersonaje, sideEffect } = (() => {
        let p = personaje;
        const possessedItemIds = new Set([
            ...Object.values(p.equipo).filter(Boolean).map(item => item!.id),
            ...p.inventario.equipamiento.map(item => item.id),
            ...p.inventario.otro.map(item => item.id),
        ]);

        const itemsToAdd = [];
        const duplicatesToAdd = [];

        for (const item of noviceGear) {
            if (!possessedItemIds.has(item.id)) {
                itemsToAdd.push(item);
                possessedItemIds.add(item.id);
            } else {
                duplicatesToAdd.push(item);
            }
        }
        
        newItemsCount = itemsToAdd.length;
        duplicateItemsCount = duplicatesToAdd.length;

        if (newItemsCount === 0 && duplicateItemsCount === 0) {
            return { updatedPersonaje: p, sideEffect: () => toast({ title: "Arsenal Completo", description: "Ya tienes todo el equipo de novato y sus duplicados." }) };
        }
        
        const newInventory = {
            ...p.inventario,
            equipamiento: [...p.inventario.equipamiento, ...itemsToAdd],
            otro: [...p.inventario.otro, ...duplicatesToAdd],
        };
        
        const updatedPersonaje = { ...p, inventario: newInventory };

        const sideEffect = () => {
            if (newItemsCount > 0) {
                toast({ title: "¡Equipo Forjado!", description: `${newItemsCount} piezas de equipo de novato añadidas a tu reserva.` });
            }
            if (duplicateItemsCount > 0) {
                toast({ title: "Equipo Duplicado", description: `${duplicateItemsCount} piezas duplicadas enviadas a Excedentes.` });
            }
        };

        return { updatedPersonaje, sideEffect };
    })();
    
    setPersonaje(updatedPersonaje);
    if(user) updatePlayerData(user.uid, updatedPersonaje);
    sideEffect?.();
  };


  const handleUnequipItem = (slot: keyof Personaje['equipo']) => {
    updatePersonaje(p => {
      const itemToUnequip = p.equipo[slot];
      if (!itemToUnequip) return {};

      const newEquipo = { ...p.equipo, [slot]: null };
      const newInventory = [...p.inventario.equipamiento, itemToUnequip];

      return {
        equipo: newEquipo,
        inventario: {
          ...p.inventario,
          equipamiento: newInventory,
        }
      }
    });
  };

  const handleEquipItem = (itemToEquip: EquipmentItem, slot: keyof Personaje['equipo']) => {
    
    const { updatedPersonaje, sideEffect } = (() => {
        if(!personaje) return { updatedPersonaje: personaje, sideEffect: undefined };

        const p = personaje;
        const newEquipo = { ...p.equipo };
        const newInventory = [...p.inventario.equipamiento.filter(i => i.id !== itemToEquip.id)];
        const currentEquippedItem = p.equipo[slot];
        let sideEffect: (() => void) | undefined;
        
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

        const updatedPersonaje = {
            ...p,
            equipo: newEquipo,
            inventario: {
                ...p.inventario,
                equipamiento: newInventory,
            }
        };
        return { updatedPersonaje, sideEffect };
    })();

    setPersonaje(updatedPersonaje);
    if(user && updatedPersonaje) {
        updatePlayerData(user.uid, updatedPersonaje);
    }
    if (sideEffect) {
        sideEffect();
    }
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

            updatePersonaje(p => ({
                xp: newXp >= p.xpSiguienteNivel ? newXp - p.xpSiguienteNivel : newXp,
                nivel: newXp >= p.xpSiguienteNivel ? p.nivel + 1 : p.nivel,
                xpSiguienteNivel: newXp >= p.xpSiguienteNivel ? p.xpSiguienteNivel * 1.5 : p.xpSiguienteNivel,
                puntosDisponibles: newXp >= p.xpSiguienteNivel ? p.puntosDisponibles + 3 : p.puntosDisponibles,
                statsDerivadas: { ...p.statsDerivadas, hpActual: p.statsDerivadas.hpMax },
                logros: p.logros.includes(newLogro) ? p.logros : [...p.logros, newLogro],
            }));

        } else {
            // Restore HP after losing
             updatePersonaje({ statsDerivadas: {...personaje.statsDerivadas, hpActual: personaje.statsDerivadas.hpMax }});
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
                onAttributeIncrease={handleAttributeIncrease}
                onAvatarChange={handleAvatarChange}
                onBannerChange={handleBannerChange}
                onNameChange={handleNameChange}
                onApodoChange={handleApodoChange}
              />
            );
        case 'equipment':
            return <EquipmentHub personaje={personaje} onEquipItem={handleEquipItem} onUnequipItem={handleUnequipItem} onDropNoviceGear={handleDropNoviceGear} />;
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

    