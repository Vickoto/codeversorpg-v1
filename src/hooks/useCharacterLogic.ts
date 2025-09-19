/**
 * @fileOverview Este hook encapsula toda la lógica de estado del personaje.
 */

'use client';

import { useState, useCallback, useEffect, useMemo } from 'react';
import type { Personaje, EquipmentBonuses, AttributeBuildPreset } from '@/lib/types';
import { updatePlayerData, getInitialPersonaje } from '@/lib/player-data';
import { recalculateStats } from '@/lib/stats';
import { useToast } from './use-toast';
import { LOGROS } from '@/lib/data/logros/logros';

const getEmptyTrainingPersonaje = (basePersonaje: Personaje): Personaje => {
    const trainingCopy = JSON.parse(JSON.stringify(getInitialPersonaje(basePersonaje.userId, basePersonaje.nombre)));
    
    trainingCopy.nombre = `${basePersonaje.nombre} (Simulación)`;
    trainingCopy.avatarUrl = basePersonaje.avatarUrl;
    trainingCopy.bannerUrl = basePersonaje.bannerUrl;
    trainingCopy.imageHint = basePersonaje.imageHint;
    trainingCopy.codex = 10000;
    
    // Inyección de botín para la simulación
    const { NoviceGear } = require('@/lib/data/items/equipment');
    const { POCION_CURACION_PEQUENA } = require('@/lib/data/items/consumables');
    
    trainingCopy.inventario.equipamiento.push(JSON.parse(JSON.stringify(NoviceGear.find((i:any) => i.id === 'novice-sword'))));
    trainingCopy.inventario.otro.push(JSON.parse(JSON.stringify(NoviceGear.find((i:any) => i.id === 'novice-dagger'))));
    trainingCopy.inventario.otro.push(JSON.parse(JSON.stringify(NoviceGear.find((i:any) => i.id === 'novice-dagger'))));
    trainingCopy.inventario.consumibles.push({...POCION_CURACION_PEQUENA, cantidad: 5});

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
            const newState = updater(p);
            if (!newState) return p;

            const { stats: newStats } = recalculateStats(newState);
            const finalState = { ...newState, statsDerivadas: newStats };
            
            if (!isTrainingMode && finalState.userId) {
                updatePlayerData(finalState.userId, finalState);
            } else if (isTrainingMode) {
                sessionStorage.setItem('trainingPersonaje', JSON.stringify(finalState));
            }
            return finalState;
        });
    }, [isTrainingMode]);
    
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
