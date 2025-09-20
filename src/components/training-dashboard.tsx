

/**
 * @fileOverview Este es el Orquestador de Simulación.
 * Es una caja negra completamente aislada para gestionar todos los reinos de prueba.
 * Toda la lógica de hooks y gestión de estado para la simulación reside aquí.
 */

'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Personaje, Enemy, BattleLogEntry, BattleResult, EquipmentItem, InventoryItem, EquipmentBonuses, Zone } from '@/lib/types';
import { useAuth } from './auth-provider';
import { Loader2 } from 'lucide-react';
import { useNotification } from '@/hooks/useNotification';
import { getPlayerData, getCleanInitialPersonaje } from '@/lib/player-data';
import { recalculateStats } from '@/lib/stats';
import { LOGROS } from '@/lib/data/logros/logros';
import { NoviceGear, CODEX_DEL_GUERRERO, ALL_CODEX, CODEX_DEL_NOVATO, BERSERKER_PRACTICE_SET, ARCANE_PRACTICE_SET } from '@/lib/data/items/equipment';
import { POCION_CURACION_PEQUENA, POCION_MANA_PEQUENA } from '@/lib/data/items/consumables';
import { HIERBA_COMUN, PIEL_LOBO, NUCLEO_GOLEM, FRAGMENTO_ALMA_ACERO, FRAGMENTO_MEDALLA_CAMPO, FRAGMENTO_MEDALLA_BOSQUE, FRAGMENTO_MEDALLA_CUEVA, FRAGMENTO_MEDALLA_MONTANA, CORAZON_DEL_COMPILADOR } from '@/lib/data/items';
import { ALL_PROLOGUE_MONSTERS } from '@/lib/data/monsters/prologue';

import { Header } from './header';
import { QuestTurnInDialog } from './quest-turn-in-dialog';
import { InventoryHub } from './inventory-hub';
import { ShopHub } from './shop-hub';
import { BattleArena } from './battle-arena';
import { EquipmentHub } from './equipment-hub';
import { TravelSystem } from './travel-system';
import { DialogueSystem } from './dialogue-system';
import { ClassBuilder } from './class-builder';


export const getBaseAttributesForClass = (className: string): Personaje['atributos'] => {
    switch (className.toLowerCase()) {
        case 'guerrero': return { fuerza: 15, vitalidad: 12, agilidad: 8, destreza: 7, inteligencia: 3, constitucion: 10, suerte: 5 };
        case 'novato': return { fuerza: 5, agilidad: 5, destreza: 5, inteligencia: 5, vitalidad: 5, constitucion: 5, suerte: 5 };
        // Agrega aquí los stats base para otras clases
        default: return { fuerza: 5, agilidad: 5, destreza: 5, inteligencia: 5, vitalidad: 5, constitucion: 5, suerte: 5 };
    }
}

const getEmptyTrainingPersonaje = (basePersonaje: Personaje): Personaje => {
    const clean = getCleanInitialPersonaje(basePersonaje.userId, `[MÁSCARA] ${basePersonaje.nombre}`);
    
    const trainingConsumables = [{ ...JSON.parse(JSON.stringify(POCION_CURACION_PEQUENA)), cantidad: 10 }];

    // Equipar el set de entrenamiento
    clean.inventario.equipamiento.push(...JSON.parse(JSON.stringify(BERSERKER_PRACTICE_SET)));
    clean.inventario.equipamiento.push(...JSON.parse(JSON.stringify(ARCANE_PRACTICE_SET)));

    return {
        ...clean,
        puntosDisponibles: 0, // Obsoleto, usamos puntosJob
        job: { ...clean.job, nivelJob: 10, puntosJob: 10, xpSiguienteNivelJob: 550 },
        avatarUrl: basePersonaje.avatarUrl,
        imageHint: basePersonaje.imageHint,
        inventario: {
            ...clean.inventario,
            consumibles: trainingConsumables,
        },
    };
};

const getInitialBattleState = (enemy: Enemy) => {
    return {
        enemy: { ...enemy, hp: enemy.maxHp },
        winner: null,
        battleLog: [{ id: crypto.randomUUID(), message: `¡Has invocado un ${enemy.name}!` }],
        isPlayerTurn: true,
    };
};


// --- The Self-Contained Training Dashboard ---

export function TrainingDashboard({ view: initialView, activeZone }: { view: 'crafting-test' | 'shop-test' | 'battle' | 'equipment' | 'inventory' | 'travel' | 'class-builder', activeZone: Zone | null }) {
    const { user } = useAuth();
    const { notify } = useNotification();
    
    const [personaje, setPersonaje] = useState<Personaje | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [currentView, setCurrentView] = useState(initialView);
    const [travelSteps, setTravelSteps] = useState(0);

    const [battleState, setBattleState] = useState(() => {
        try {
            const savedBattleData = sessionStorage.getItem('trainingBattleState');
            if (savedBattleData) {
                return JSON.parse(savedBattleData);
            }
        } catch (error) {
            console.warn("Error al cargar estado de batalla, reiniciando:", error);
        }
        const firstMonster = activeZone?.monsters[0] || ALL_PROLOGUE_MONSTERS[0];
        return getInitialBattleState(firstMonster);
    });

    // 1. Character and Battle State Logic
    useEffect(() => {
        if (user && !personaje) {
            const unsubscribe = getPlayerData(user.uid, (playerData) => {
                const baseData = playerData || getCleanInitialPersonaje(user.uid, user.displayName);
                
                // Cargar personaje de simulación
                try {
                    const savedTrainingData = sessionStorage.getItem('trainingPersonaje');
                    if (savedTrainingData) {
                        const parsedData = JSON.parse(savedTrainingData);
                        // Forzar el recálculo al cargar
                        const { stats } = recalculateStats(parsedData);
                        setPersonaje({ ...parsedData, statsDerivadas: stats });
                    } else {
                        throw new Error("No hay datos de sesión. Creando una nueva.");
                    }
                } catch (error) {
                    console.warn("Creando nueva máscara de personaje:", error);
                     const newTrainingPersonaje = getEmptyTrainingPersonaje(baseData);
                    const { stats } = recalculateStats(newTrainingPersonaje);
                    setPersonaje({ ...newTrainingPersonaje, statsDerivadas: stats });
                }

                // Cargar progreso de viaje
                const savedTravelProgress = sessionStorage.getItem('travelProgress');
                if (savedTravelProgress && activeZone) {
                    const progress = JSON.parse(savedTravelProgress);
                    if (progress.zoneId === activeZone.id) {
                        setTravelSteps(progress.steps);
                    }
                }

                setIsLoading(false);
            }, () => {
                // Si el jugador no existe en la DB
                 const baseData = getCleanInitialPersonaje(user.uid, user.displayName);
                 setPersonaje(getEmptyTrainingPersonaje(baseData));
                 setIsLoading(false);
            });
            return () => unsubscribe();
        }
    }, [user, initialView, activeZone, personaje]);

    useEffect(() => {
        if (personaje) {
            sessionStorage.setItem('trainingPersonaje', JSON.stringify(personaje));
        }
    }, [personaje]);

    useEffect(() => {
        if (activeZone) {
            const progress = { zoneId: activeZone.id, steps: travelSteps };
            sessionStorage.setItem('travelProgress', JSON.stringify(progress));
        }
    }, [travelSteps, activeZone]);
    
     useEffect(() => {
        if (currentView === 'battle' && battleState) {
            sessionStorage.setItem('trainingBattleState', JSON.stringify(battleState));
        }
    }, [battleState, currentView]);


    const equipmentBonuses = useMemo(() => {
        if (!personaje) return {} as EquipmentBonuses;
        return recalculateStats(personaje).bonuses;
    }, [personaje]);


    // 2. Character Logic
    const updatePersonajeState = useCallback((updater: (p: Personaje) => Personaje | null) => {
        setPersonaje(p => {
            if (!p) return null;
            const updated = updater(p);
            if (!updated) return p;
            
            const { stats } = recalculateStats(updated);
            return { ...updated, statsDerivadas: stats };
        });
    }, []);
    
    const handleClassChange = useCallback((codexId: string) => {
        updatePersonajeState(p => {
            if (!p) return null;
            
            const selectedCodex = ALL_CODEX.find(c => c.id === codexId);
            if (!selectedCodex || p.equipo.codex?.id === codexId) return p;

            let p_copy = JSON.parse(JSON.stringify(p));
            const newClassName = selectedCodex.class === 'any' ? 'Novato' : selectedCodex.class;
            
            // Si la clase es diferente, aplicamos el ritual de re-especialización
            if (p_copy.clase !== newClassName) {
                const oldBaseAttributes = getBaseAttributesForClass(p_copy.clase);
                let refundedPoints = 0;
                for (const attr of Object.keys(oldBaseAttributes) as (keyof Personaje['atributos'])[]) {
                    refundedPoints += (p_copy.atributos[attr] - oldBaseAttributes[attr]);
                }
                
                // Reembolsar puntos y resetear atributos
                p_copy.job.puntosJob += refundedPoints;
                p_copy.atributos = getBaseAttributesForClass(newClassName);
                p_copy.clase = newClassName;
                
                // Encuentra y desequipa el viejo codex si existe
                if(p_copy.equipo.codex) {
                    const oldCodex = p_copy.equipo.codex;
                    if(!p_copy.inventario.equipamiento.find((i: EquipmentItem) => i.id === oldCodex.id)) {
                        p_copy.inventario.equipamiento.push(oldCodex);
                    }
                }
                
                // Equipa el nuevo codex y quitalo del inventario
                p_copy.equipo.codex = selectedCodex;
                p_copy.inventario.equipamiento = p_copy.inventario.equipamiento.filter((i: EquipmentItem) => i.id !== selectedCodex.id);


                notify({
                    title: `Clase Cambiada a ${newClassName}`,
                    description: `Tus atributos han sido reseteados y ${refundedPoints} puntos de Job han sido devueltos.`
                });
            } else {
                 p_copy.equipo.codex = selectedCodex;
            }
            
            return p_copy;
        });
    }, [updatePersonajeState, notify]);
    
    const handleAttributeIncrease = useCallback((attr: keyof Personaje['atributos']) => {
        updatePersonajeState(p => {
            if (!p || p.job.puntosJob <= 0) return null;
            const newState = {
                ...p,
                job: { ...p.job, puntosJob: p.job.puntosJob - 1 },
                atributos: { ...p.atributos, [attr]: p.atributos[attr] + 1 },
            };
            return newState;
        });
    }, [updatePersonajeState]);

    const handleSaveBuild = useCallback(() => {
         updatePersonajeState(p => {
            if (!p) return null;
            const currentBuild = {
                nombre: `${p.clase} - ${new Date().toLocaleDateString()}`,
                puntos: p.atributos,
            };
            notify({ title: "Build Guardada", description: `Tu distribución de atributos para ${p.clase} ha sido guardada.` });
            return { ...p, buildsGuardadas: { ...p.buildsGuardadas, [p.clase]: currentBuild } };
        });
    }, [updatePersonajeState, notify]);

    const handleLoadBuild = useCallback(() => {
        updatePersonajeState(p => {
            if (!p) return null;
            const savedBuild = p.buildsGuardadas[p.clase];
            if (!savedBuild) {
                notify({ variant: 'destructive', title: "Sin Build Guardada", description: `No tienes una build para la clase ${p.clase}.` });
                return p;
            }
            
            let p_copy = JSON.parse(JSON.stringify(p));
            const baseAttrs = getBaseAttributesForClass(p_copy.clase);

            let totalPointsToReturn = 0;
            for(const attr in p_copy.atributos) {
                totalPointsToReturn += p_copy.atributos[attr as keyof Personaje['atributos']] - baseAttrs[attr as keyof Personaje['atributos']];
            }
            p_copy.job.puntosJob += totalPointsToReturn;
            
            let buildCost = 0;
            for(const attr in savedBuild.puntos) {
                buildCost += savedBuild.puntos[attr as keyof Personaje['atributos']] - baseAttrs[attr as keyof Personaje['atributos']];
            }

            if (p_copy.job.puntosJob < buildCost) {
                notify({ variant: 'destructive', title: "Puntos de Job Insuficientes", description: `Necesitas ${buildCost} puntos para esta build, pero solo tienes ${p_copy.job.puntosJob}.` });
                 p_copy.job.puntosJob -= totalPointsToReturn; // Revertir el reembolso si falla
                return p;
            }

            p_copy.atributos = savedBuild.puntos;
            p_copy.job.puntosJob -= buildCost;
            
            notify({ title: "Build Cargada", description: `Tus atributos han sido reasignados.` });

            return p_copy;
        });
    }, [updatePersonajeState, notify]);

    const handleResetAttributes = useCallback(() => {
        updatePersonajeState(p => {
            if(!p) return null;
            let p_copy = JSON.parse(JSON.stringify(p));
            const baseAttrs = getBaseAttributesForClass(p_copy.clase);
            
            const expectedTotalPoints = p_copy.job.nivelJob;

            let pointsSpent = 0;
            for(const attr in p_copy.atributos) {
                pointsSpent += p_copy.atributos[attr as keyof Personaje['atributos']] - baseAttrs[attr as keyof Personaje['atributos']];
            }
            
            const totalPointsAvailable = p_copy.job.puntosJob + pointsSpent;
            
            if (p_copy.job.puntosJob === expectedTotalPoints) {
                 notify({title: "Puntos ya reiniciados", description: `Ya tienes ${expectedTotalPoints} puntos de Job, que es el total para tu nivel.`});
                 return p;
            }

            p_copy.atributos = baseAttrs;
            p_copy.job.puntosJob = expectedTotalPoints;

            notify({title: "Atributos Reiniciados", description: `Se han devuelto todos tus puntos. Ahora tienes ${p_copy.job.puntosJob} Puntos de Job.`});

            return p_copy;
        });
    }, [updatePersonajeState, notify]);


    // 3. Inventory Logic
    const handleTurnInQuestItems = useCallback((itemsToTurnIn: InventoryItem[], rewardItem: InventoryItem) => {
        updatePersonajeState(p => {
            if (!p) return null;
            let p_copy = JSON.parse(JSON.stringify(p));

            for (const itemToTurnIn of itemsToTurnIn) {
                const existingQuestItem = p_copy.inventario.objetosClave.find((i: InventoryItem) => i.id === itemToTurnIn.id);
                if (existingQuestItem) existingQuestItem.cantidad -= itemToTurnIn.cantidad;
            }
            p_copy.inventario.objetosClave = p_copy.inventario.objetosClave.filter((i: InventoryItem) => i.cantidad > 0);

            const rewardItemCopy = JSON.parse(JSON.stringify(rewardItem));
            
            const existingReward = p_copy.inventario.objetosClave.find((i: InventoryItem) => i.id === rewardItemCopy.id);
            if (existingReward) {
                existingReward.cantidad += rewardItemCopy.cantidad;
            } else {
                p_copy.inventario.objetosClave.push(rewardItemCopy);
            }
        
            notify({ title: "¡Forja Completada!", description: `Has recibido: ${rewardItem.nombre}.` });
            
            return p_copy;
        });
    }, [updatePersonajeState, notify]);
    
    const handleEquipItem = useCallback((itemToEquip: EquipmentItem, slot: keyof Personaje['equipo']) => {
        updatePersonajeState(p => {
          if (!p) return null;
          let p_copy = JSON.parse(JSON.stringify(p));
          
          let newEquipo = { ...p_copy.equipo };
          const newInventory = p_copy.inventario.equipamiento.filter((i: EquipmentItem) => i.id !== itemToEquip.id);
          const currentEquippedItem = newEquipo[slot];
          
          if (currentEquippedItem) newInventory.push(currentEquippedItem);
          newEquipo[slot] = itemToEquip;
          
          notify({ title: 'Objeto Equipado', description: `${itemToEquip.nombre} ha sido equipado.` });

          if (itemToEquip.type === 'armaDosManos') {
              if (newEquipo.arma) { newInventory.push(newEquipo.arma); newEquipo.arma = null; }
              if (newEquipo.escudo) { newInventory.push(newEquipo.escudo); newEquipo.escudo = null; }
          } else if (itemToEquip.type === 'arma' || itemToEquip.type === 'escudo') {
              if (newEquipo.armaDosManos) {
                  notify({ title: "Arma a dos manos guardada", description: `Se guardó ${newEquipo.armaDosManos.nombre} en la reserva.` });
                  newInventory.push(newEquipo.armaDosManos);
                  newEquipo.armaDosManos = null;
              }
          }
          
          p_copy.equipo = newEquipo;
          p_copy.inventario.equipamiento = newInventory;
          return p_copy;
        });
    }, [updatePersonajeState, notify]);

    const handleUnequipItem = useCallback((slot: keyof Personaje['equipo']) => {
        updatePersonajeState(p => {
          if (!p) return null;
          const itemToUnequip = p.equipo[slot];
          if (!itemToUnequip) return p;

          const newEquipo = { ...p.equipo, [slot]: null };
          const newInventory = [...p.inventario.equipamiento, itemToUnequip];
          
          notify({ title: 'Objeto Desequipado', description: `${itemToUnequip.nombre} ha sido movido a la reserva.` });

          return { ...p, equipo: newEquipo, inventario: { ...p.inventario, equipamiento: newInventory }};
        });
    }, [updatePersonajeState, notify]);

    const handleDropPracticeGear = useCallback(() => {
        updatePersonajeState(p => {
          if (!p) return null;
          const allPracticeItems = [...BERSERKER_PRACTICE_SET, ...ARCANE_PRACTICE_SET];
          const itemsToAdd: EquipmentItem[] = [];
          const possessedItemIds = new Set([...Object.values(p.equipo).filter(Boolean).map(item => item!.id), ...p.inventario.equipamiento.map(item => item.id)]);

          for(const item of allPracticeItems) {
              const itemCopy = JSON.parse(JSON.stringify(item));
              if(!possessedItemIds.has(itemCopy.id)) itemsToAdd.push(itemCopy);
          }
          
          if (itemsToAdd.length > 0) notify({ title: "¡Equipo de Práctica Forjado!", description: `${itemsToAdd.length} piezas de poder arcano añadidas a tu reserva.` });
          else notify({ title: "Equipo ya en posesión", description: "Ya tienes todo el equipo de práctica." });
          
          return { ...p, inventario: { ...p.inventario, equipamiento: [...p.inventario.equipamiento, ...itemsToAdd] } };
        });
    }, [updatePersonajeState, notify]);
    
     const handleAddTestItems = useCallback(() => {
        updatePersonajeState(p => {
            if (!p) return null;
            let p_copy = JSON.parse(JSON.stringify(p));

            const testItems: InventoryItem[] = [
                FRAGMENTO_MEDALLA_CAMPO,
                FRAGMENTO_MEDALLA_BOSQUE,
                FRAGMENTO_MEDALLA_CUEVA,
                FRAGMENTO_MEDALLA_MONTANA,
                CORAZON_DEL_COMPILADOR,
            ];

            for (const testItem of testItems) {
                 const itemCopy = { ...JSON.parse(JSON.stringify(testItem)), cantidad: 1 };
                 const existingItem = p_copy.inventario.objetosClave.find((i: InventoryItem) => i.id === itemCopy.id);
                 if (!existingItem) {
                     p_copy.inventario.objetosClave.push(itemCopy);
                 }
            }

            notify({ title: 'Materiales de Prueba Añadidos', description: 'Todos los componentes para la llave han sido añadidos.' });
            return p_copy;
        });
    }, [updatePersonajeState, notify]);

    const handleBuyItem = useCallback((itemToBuy: EquipmentItem | InventoryItem, quantity: number) => {
        updatePersonajeState(p => {
          if (!p) return null;
          const totalPrice = itemToBuy.precioCompra * quantity;
          if (p.codex < totalPrice) {
            notify({ variant: 'destructive', title: 'Fondos Insuficientes' });
            return p;
          }
          
          const p_copy = JSON.parse(JSON.stringify(p));
          p_copy.codex -= totalPrice;

          if ('stats' in itemToBuy) {
            for (let i = 0; i < quantity; i++) p_copy.inventario.equipamiento.push(JSON.parse(JSON.stringify(itemToBuy)));
          } else {
            const category = itemToBuy.id.startsWith('consumable') ? 'consumibles' : 'materiales';
            const existing = p_copy.inventario[category].find((i: InventoryItem) => i.id === itemToBuy.id);
            if (existing) existing.cantidad += quantity;
            else p_copy.inventario[category].push({ ...JSON.parse(JSON.stringify(itemToBuy)), cantidad: quantity });
          }
          notify({ title: 'Compra Exitosa', description: `Has comprado ${quantity}x ${itemToBuy.nombre} por ${totalPrice} Codex.` });
          return p_copy;
        });
    }, [updatePersonajeState, notify]);

    const handleSellItem = useCallback((itemToSell: EquipmentItem | InventoryItem, quantity: number) => {
        updatePersonajeState(p => {
            if (!p) return null;
            const totalPrice = itemToSell.precioVenta * quantity;
            const p_copy = JSON.parse(JSON.stringify(p));
            p_copy.codex += totalPrice;

            if ('stats' in itemToSell) {
                let soldCount = 0;
                p_copy.inventario.equipamiento = p_copy.inventario.equipamiento.filter((item: EquipmentItem) => {
                    if (item.id === itemToSell.id && soldCount < quantity) { soldCount++; return false; }
                    return true;
                });
                p_copy.inventario.otro = p_copy.inventario.otro.filter((item: EquipmentItem) => {
                     if (item.id === itemToSell.id && soldCount < quantity) { soldCount++; return false; }
                    return true;
                });
            } else {
                const category = itemToSell.id.startsWith('consumable') ? 'consumibles' : 'materiales';
                const existing = p_copy.inventario[category].find((i: InventoryItem) => i.id === itemToSell.id);
                if (existing) {
                    existing.cantidad -= quantity;
                    if (existing.cantidad <= 0) p_copy.inventario[category] = p_copy.inventario[category].filter((i: InventoryItem) => i.id !== itemToSell.id);
                }
            }
            notify({ title: 'Venta Exitosa', description: `Has vendido ${quantity}x ${itemToSell.nombre} por ${totalPrice} Codex.` });
            return p_copy;
        });
    }, [updatePersonajeState, notify]);
    
    const handleUseItem = useCallback((itemToUse: InventoryItem, inBattle: boolean = false) => {
        updatePersonajeState(p => {
            if (!p) return null;

            let p_copy = JSON.parse(JSON.stringify(p));
            let itemUsed = false;
            let effectApplied = false;

            if (itemToUse.id.includes('hp-potion')) {
                if (p_copy.statsDerivadas.hpActual < p_copy.statsDerivadas.hpMax) {
                    const healAmount = 30;
                    p_copy.statsDerivadas.hpActual = Math.min(p_copy.statsDerivadas.hpMax, p_copy.statsDerivadas.hpActual + healAmount);
                    notify({ title: '¡Salud restaurada!', description: `Has recuperado ${healAmount} HP.` });
                    effectApplied = true;
                } else {
                    notify({ variant: 'destructive', title: 'Salud al Máximo', description: 'No puedes usar esta poción ahora.' });
                }
            }
            
            if (effectApplied) {
                const existing = p_copy.inventario.consumibles.find((i: InventoryItem) => i.id === itemToUse.id);
                if (existing && existing.cantidad > 0) {
                    existing.cantidad -= 1;
                    itemUsed = true;
                }
            }

            if (itemUsed) {
                p_copy.inventario.consumibles = p_copy.inventario.consumibles.filter((i: InventoryItem) => i.cantidad > 0);
                if (inBattle) {
                     addBattleLog(`> Has usado ${itemToUse.nombre} y recuperas salud.`);
                     setBattleState(prev => ({ ...prev, isPlayerTurn: false }));
                }
            }

            return p_copy;
        });
    }, [updatePersonajeState, notify]);


    // 4. Battle Logic
    
    const addBattleLog = useCallback((message: string) => {
        setBattleState(prev => ({ ...prev, battleLog: [{ id: crypto.randomUUID(), message }, ...prev.battleLog] }));
    }, []);

    const handleBattleEnd = useCallback((result: BattleResult) => {
        if (result.result === 'win' && battleState.enemy?.battleRewards) {
            updatePersonajeState(p => {
                if (!p || !battleState.enemy) return p;
                const { xpGained, codexGained, loot } = battleState.enemy.battleRewards;
                let p_copy = JSON.parse(JSON.stringify(p));
                p_copy.xp += xpGained;
                p_copy.codex += codexGained;

                notify({ title: `¡Victoria!`, description: `Has ganado ${xpGained} XP y ${codexGained} Codex.` });

                loot.forEach((item: EquipmentItem | InventoryItem) => {
                    const itemCopy = JSON.parse(JSON.stringify(item));
                    const isEquipment = 'stats' in itemCopy;

                    notify({ title: `Botín Obtenido`, description: `Has recibido: ${item.nombre}.` });

                    if (isEquipment) {
                         const possessedItemIds = new Set([...Object.values(p_copy.equipo).filter(Boolean).map((i: any) => i!.id), ...p_copy.inventario.equipamiento.map((i: any) => i.id), ...p_copy.inventario.otro.map((i: any) => i.id)]);
                        if (possessedItemIds.has(itemCopy.id)) p_copy.inventario.otro.push(itemCopy);
                        else p_copy.inventario.equipamiento.push(itemCopy);
                    } else {
                        const category = itemCopy.id.startsWith('consumable') ? 'consumibles' : (itemCopy.id.startsWith('mission') ? 'objetosClave' : 'materiales');
                        const existing = p_copy.inventario[category].find((i: InventoryItem) => i.id === itemCopy.id);
                        if(existing) {
                            existing.cantidad += itemCopy.cantidad;
                        } else {
                            p_copy.inventario[category].push(itemCopy);
                        }
                    }
                });
                
                return p_copy;
            });

            if (!battleState.enemy.id.includes('boss-')) {
                setCurrentView('travel');
            }
        }
    }, [battleState.enemy, updatePersonajeState, notify]);

    const handlePlayerAttack = useCallback(() => {
        if (!battleState.isPlayerTurn || !battleState.enemy || battleState.winner || !personaje) return;
        
        const minDamage = personaje.statsDerivadas.ataqueFisicoMin;
        const maxDamage = personaje.statsDerivadas.ataqueFisicoMax;
        const damage = Math.floor(Math.random() * (maxDamage - minDamage + 1)) + minDamage;

        const newEnemyHp = Math.max(0, battleState.enemy.hp - damage);
        addBattleLog(`> Atacas e infliges ${damage} de daño a ${battleState.enemy.name}.`);

        if (newEnemyHp <= 0) {
            addBattleLog(`> ¡Has derrotado a ${battleState.enemy.name}!`);
            setBattleState(prev => ({ ...prev, enemy: { ...prev.enemy!, hp: 0 }, winner: 'player' }));
            handleBattleEnd({ result: 'win' });
        } else {
            setBattleState(prev => ({ ...prev, enemy: { ...prev.enemy!, hp: newEnemyHp }, isPlayerTurn: false }));
        }
    }, [battleState, personaje, addBattleLog, handleBattleEnd]);

    const handlePlayerDefend = useCallback(() => {
        if (!battleState.isPlayerTurn || !battleState.enemy || battleState.winner) return;
        addBattleLog('> Te preparas para el siguiente ataque.');
        setBattleState(prev => ({ ...prev, isPlayerTurn: false }));
    }, [battleState, addBattleLog]);

    const handleRestartBattle = useCallback(() => {
        if (!personaje) return;

        setPersonaje(p => {
            if (!p) return p;
            const newStats = { ...p.statsDerivadas, hpActual: p.statsDerivadas.hpMax };
            return { ...p, statsDerivadas: newStats };
        });

        setBattleState(getInitialBattleState(battleState.enemy));
    }, [battleState.enemy, personaje]);

    const handleEncounter = (enemyId: string) => {
        const enemyData = ALL_PROLOGUE_MONSTERS.find(m => m.id === enemyId);
        if (enemyData) {
            setBattleState(getInitialBattleState(enemyData));
            setCurrentView('battle');
        }
    };

    const handleAdvance = () => {
        if (!personaje || !activeZone) return;
    
        const diceRoll = Math.floor(Math.random() * 3) + 1;
        const bonusSteps = personaje.statsDerivadas.pasos > 1 ? personaje.statsDerivadas.pasos - 1 : 0;
        const totalSteps = diceRoll + bonusSteps;
        const newTotal = travelSteps + totalSteps;
    
        notify({
            title: "Tirada de Avance",
            description: `Has sacado un ${diceRoll} ${bonusSteps > 0 ? `+ ${bonusSteps} de bono` : ''}. Avanzas ${totalSteps} pasos.`,
        });
    
        if (newTotal >= activeZone.stepsRequired) {
            setTravelSteps(activeZone.stepsRequired);
            notify({
                title: "¡Destino Alcanzado!",
                description: `Has cruzado los ${activeZone.nombre}. ¡Prepárate para el desafío final!`,
            });
            setTimeout(() => handleEncounter(activeZone.boss.id), 1000);
        } else {
            setTravelSteps(newTotal);
            notify({
                title: "¡Amenaza a la Vista!",
                description: `Un monstruo te corta el paso.`,
                variant: 'destructive',
            });
            const randomMonster = activeZone.monsters[Math.floor(Math.random() * activeZone.monsters.length)];
            setTimeout(() => handleEncounter(randomMonster.id), 1000);
        }
    };

    useEffect(() => {
        if (battleState.isPlayerTurn === false && battleState.winner === null && battleState.enemy && personaje) {
            const timeout = setTimeout(() => {
                const damage = 10;
                updatePersonajeState(p => {
                    if (!p) return p;
                    const newHp = Math.max(0, p.statsDerivadas.hpActual - damage);
                    if (newHp <= 0) {
                        addBattleLog('> Has sido derrotado.');
                        setBattleState(prev => ({ ...prev, winner: 'enemy' }));
                        return p;
                    } else {
                        setBattleState(prev => ({ ...prev, isPlayerTurn: true }));
                    }
                    return { ...p, statsDerivadas: { ...p.statsDerivadas, hpActual: newHp } };
                });
                addBattleLog(`> ${battleState.enemy.name} te ataca e inflige ${damage} de daño.`);
            }, 1500);
            return () => clearTimeout(timeout);
        }
    }, [battleState, personaje, addBattleLog, updatePersonajeState]);
    

    if (isLoading || !personaje) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
                <p className="mt-4 text-lg">Cargando Simulación...</p>
            </div>
        );
    }
    
    // The render logic
    const renderView = () => {
        switch (currentView) {
            case 'class-builder':
                return <ClassBuilder 
                            personaje={personaje} 
                            handleClassChange={handleClassChange}
                            handleSaveBuild={handleSaveBuild}
                            handleLoadBuild={handleLoadBuild}
                            handleAttributeIncrease={handleAttributeIncrease}
                            handleResetAttributes={handleResetAttributes}
                        />;
            case 'crafting-test':
                return (
                    <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                        <QuestTurnInDialog personaje={personaje} onTurnIn={handleTurnInQuestItems} onAddTestItems={handleAddTestItems} isTrainingMode={true} />
                        <InventoryHub personaje={personaje} isTrainingMode={true} onUseItem={(item) => handleUseItem(item)} />
                    </div>
                );
            case 'shop-test':
                return <ShopHub personaje={personaje} handleBuyItem={handleBuyItem} handleSellItem={handleSellItem} isTestMode={true} />;
            case 'battle':
                return <BattleArena 
                            personaje={personaje} 
                            enemy={battleState.enemy}
                            battleLog={battleState.battleLog}
                            winner={battleState.winner}
                            isPlayerTurn={battleState.isPlayerTurn}
                            handlePlayerAttack={handlePlayerAttack}
                            handlePlayerDefend={handlePlayerDefend}
                            handleUseItemInBattle={(item) => handleUseItem(item, true)}
                            handleRestartBattle={handleRestartBattle}
                            isBossBattle={battleState.enemy?.id.includes('boss-')}
                            onReturnToHub={() => setCurrentView('travel')}
                        />;
            case 'equipment':
                return <EquipmentHub personaje={personaje} equipmentBonuses={equipmentBonuses} onEquipItem={handleEquipItem} onUnequipItem={handleUnequipItem} onDropNoviceGear={handleDropPracticeGear} isTrainingMode={true} />;
            case 'inventory':
                return <InventoryHub personaje={personaje} isTrainingMode={true} onUseItem={(item) => handleUseItem(item)} />;
            case 'travel':
                if (!activeZone) return <div>Zona no encontrada. Vuelve al <a href="/prologue">hub del prólogo</a>.</div>;
                return <TravelSystem 
                            personaje={personaje} 
                            zone={activeZone} 
                            steps={travelSteps}
                            onAdvance={handleAdvance}
                            onUseItem={(item) => handleUseItem(item)}
                            onAddTestItems={handleAddTestItems}
                        />;
            default:
                return null;
        }
    }

    return (
        <>
            <Header personaje={personaje} onNameChange={()=>{}} onApodoChange={()=>{}} onAvatarChange={()=>{}} onBannerChange={()=>{}} isTrainingMode={true} />
            <main className="container mx-auto p-4 md:p-8 flex-grow flex items-center justify-center">
                {renderView()}
            </main>
        </>
    );
}

    

    
