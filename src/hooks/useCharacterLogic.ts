/**
 * @fileOverview Este hook encapsula toda la lógica de estado del personaje.
 */

'use client';

import { useState, useCallback, useEffect, useMemo } from 'react';
import type { Personaje, EquipmentBonuses, AttributeBuildPreset, EquipmentItem, InventoryItem } from '@/lib/types';
import { updatePlayerData, getInitialPersonaje } from '@/lib/player-data';
import { recalculateStats } from '@/lib/stats';
import { useToast } from './use-toast';
import { LOGROS } from '@/lib/data/logros/logros';
import { NoviceGear } from '@/lib/data/items/equipment';
import { POCION_CURACION_PEQUENA, POCION_MANA_PEQUENA } from '@/lib/data/items/consumables';
import { HIERBA_COMUN, PIEL_LOBO } from '@/lib/data/items/materials';

const getEmptyTrainingPersonaje = (basePersonaje: Personaje): Personaje => {
    const trainingCopy = JSON.parse(JSON.stringify(getInitialPersonaje(basePersonaje.userId, basePersonaje.nombre)));
    
    trainingCopy.nombre = `${basePersonaje.nombre} (Simulación)`;
    trainingCopy.avatarUrl = basePersonaje.avatarUrl;
    trainingCopy.bannerUrl = basePersonaje.bannerUrl;
    trainingCopy.imageHint = basePersonaje.imageHint;
    
    // Simulación de inventario
    trainingCopy.inventario = { 
        consumibles: [{...POCION_CURACION_PEQUENA, cantidad: 5}], 
        materiales: [], 
        objetosClave: [], 
        equipamiento: [NoviceGear[0], NoviceGear[1]], // Un par de items para vender
        otro: [NoviceGear[2], NoviceGear[2], NoviceGear[3]] // Items duplicados en el bunker
    };

    trainingCopy.equipo = { cabeza: null, hombros: null, pecho: null, guantes: null, piernas: null, pies: null, arma: null, escudo: null, armaDosManos: null, amuleto: null, anillo1: null, capa: null, aretes: null, codex: null };
    trainingCopy.codex = 10000; // Fondos para la simulación
    trainingCopy.logros = [];
    trainingCopy.haRecibidoEquipoNovato = false;
    trainingCopy.haRecibidoPaqueteNovato = false;
    
    const { stats } = recalculateStats(trainingCopy);
    trainingCopy.statsDerivadas = stats;
    
    return trainingCopy;
};

export function useCharacterLogic(
    initialPersonaje: Personaje | null,
    isTrainingMode: boolean,
    baseRealPersonaje: Personaje | null
) {
    const [personaje, setPersonaje] = useState<Personaje | null>(initialPersonaje);
    const [trainingPersonaje, setTrainingPersonaje] = useState<Personaje | null>(null);
    const { toast } = useToast();

    useEffect(() => {
        if (isTrainingMode) {
            const savedTrainingData = typeof window !== 'undefined' ? sessionStorage.getItem('trainingPersonaje') : null;
            if (savedTrainingData) {
                setTrainingPersonaje(JSON.parse(savedTrainingData));
            } else if (baseRealPersonaje) {
                setTrainingPersonaje(getEmptyTrainingPersonaje(baseRealPersonaje));
            }
        } else {
             if (initialPersonaje && !personaje) {
                setPersonaje(initialPersonaje);
            }
        }
    }, [isTrainingMode, initialPersonaje, baseRealPersonaje, personaje]);
    
    const activePersonaje = isTrainingMode ? trainingPersonaje : personaje;

    const equipmentBonuses = useMemo(() => {
        if (!activePersonaje) return {} as EquipmentBonuses;
        return recalculateStats(activePersonaje).bonuses;
    }, [activePersonaje]);

    const updatePersonajeState = useCallback((updater: (p: Personaje) => Personaje | null) => {
        const stateSetter = isTrainingMode ? setTrainingPersonaje : setPersonaje;

        stateSetter(p => {
            if (!p) return null;
            const oldState = JSON.parse(JSON.stringify(p));
            const newState = updater(p);
            if (!newState) return p;

            const { stats: newStats } = recalculateStats(newState);
            const finalState = { ...newState, statsDerivadas: newStats };
            
            // --- Lógica de Toast ---
            if (finalState.xp > oldState.xp) {
                toast({ title: "¡Experiencia Ganada!", description: `Has ganado ${finalState.xp - oldState.xp} puntos de experiencia.` });
            }
             if (finalState.codex > oldState.codex) {
                toast({ title: "¡Codex Obtenido!", description: `Has obtenido ${finalState.codex - oldState.codex} Codex.` });
            } else if (finalState.codex < oldState.codex) {
                toast({ title: "Compra Realizada", description: `Has gastado ${oldState.codex - finalState.codex} Codex.` });
            }

            const oldInventoryMap = new Map<string, number>();
            [...oldState.inventario.equipamiento, ...oldState.inventario.consumibles, ...oldState.inventario.materiales, ...oldState.inventario.otro].forEach((item: EquipmentItem | InventoryItem) => {
                oldInventoryMap.set(item.id, (oldInventoryMap.get(item.id) || 0) + (item.cantidad || 1));
            });

            const newInventoryMap = new Map<string, {item: EquipmentItem | InventoryItem, count: number}>();
             [...finalState.inventario.equipamiento, ...finalState.inventario.consumibles, ...finalState.inventario.materiales, ...finalState.inventario.otro].forEach((item: EquipmentItem | InventoryItem) => {
                const existing = newInventoryMap.get(item.id);
                if (existing) {
                    existing.count += (item.cantidad || 1);
                } else {
                    newInventoryMap.set(item.id, { item, count: (item.cantidad || 1) });
                }
            });

            newInventoryMap.forEach(({ item, count }, id) => {
                const oldCount = oldInventoryMap.get(id) || 0;
                if (count > oldCount) {
                    toast({ title: "¡Objeto Adquirido!", description: `Has conseguido: ${item.nombre} (x${count - oldCount})` });
                } else if (count < oldCount) {
                     toast({ title: "Objeto Vendido", description: `Has vendido: ${item.nombre} (x${oldCount - count})` });
                }
            });


            // --- Fin Lógica de Toast ---


            if (!isTrainingMode && finalState.userId) {
                updatePlayerData(finalState.userId, finalState);
            } else if (isTrainingMode) {
                sessionStorage.setItem('trainingPersonaje', JSON.stringify(finalState));
            }
            return finalState;
        });
    }, [isTrainingMode, toast]);
    
    const handleAttributeIncrease = useCallback((attr: keyof Personaje['atributos']) => {
        updatePersonajeState(p => {
            if (!p || p.puntosDisponibles <= 0) return p;
            const hasAchievement = p.logros.includes(LOGROS.PRIMER_PUNTO_ASIGNADO.id);
            const newState = {
                ...p,
                puntosDisponibles: p.puntosDisponibles - 1,
                atributos: {
                  ...p.atributos,
                  [attr]: p.atributos[attr] + 1,
                },
                logros: (hasAchievement || isTrainingMode) ? p.logros : [...p.logros, LOGROS.PRIMER_PUNTO_ASIGNADO.id],
            };
            if (!hasAchievement && !isTrainingMode) {
                toast({ title: "¡Logro Desbloqueado!", description: LOGROS.PRIMER_PUNTO_ASIGNADO.descripcion });
            }
            return newState;
        });
    }, [isTrainingMode, toast, updatePersonajeState]);

    const handleSaveBuild = useCallback(() => {
        updatePersonajeState(p => {
            if (!p) return null;
            const currentBuild: AttributeBuildPreset = {
                nombre: `${p.clase} - ${new Date().toLocaleDateString()}`,
                puntos: p.atributos,
            };
            toast({
                title: "Build Guardada",
                description: `Tu distribución de atributos para la clase ${p.clase} ha sido guardada.`
            });
            return {
                ...p,
                buildsGuardadas: {
                    ...p.buildsGuardadas,
                    [p.clase]: currentBuild,
                }
            };
        });
    }, [toast, updatePersonajeState]);
    
    const handleLoadBuild = useCallback(() => {
        updatePersonajeState(p => {
            if (!p) return null;
            const savedBuild = p.buildsGuardadas[p.clase];
            if (!savedBuild) {
                toast({ variant: 'destructive', title: "Sin Build Guardada", description: `No tienes una build guardada para la clase ${p.clase}.` });
                return p;
            }

            const totalPointsInBuild = Object.values(savedBuild.puntos).reduce((sum, val) => sum + val, 0);
            const basePoints = Object.values(getInitialPersonaje('','').atributos).reduce((sum, val) => sum + val, 0);
            const pointsFromLevels = (p.nivel - 1) * 5; // Asumiendo 5 puntos por nivel
            const totalAvailablePoints = basePoints + pointsFromLevels + p.puntosDisponibles;
            
            if (totalPointsInBuild > totalAvailablePoints) {
                 toast({ variant: 'destructive', title: "Puntos Insuficientes", description: `No tienes los puntos de atributo necesarios para cargar esta build.` });
                 return p;
            }
            
            const currentSpentPoints = Object.values(p.atributos).reduce((sum, val) => sum + val, 0) - basePoints;
            const newSpentPoints = totalPointsInBuild - basePoints;
            
            const newAvailablePoints = p.puntosDisponibles + (currentSpentPoints - newSpentPoints);

            toast({ title: "Build Cargada", description: `Tus atributos han sido reasignados a la build guardada.` });

            return {
                ...p,
                atributos: savedBuild.puntos,
                puntosDisponibles: newAvailablePoints
            };
        });
    }, [toast, updatePersonajeState]);

    return { 
        personaje: activePersonaje,
        updatePersonajeState, 
        equipmentBonuses,
        handleAttributeIncrease,
        handleSaveBuild,
        handleLoadBuild
    };
}
