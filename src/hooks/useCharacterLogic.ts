

/**
 * @fileOverview Este hook encapsula toda la lógica de estado del personaje.
 */

'use client';

import { useState, useCallback, useMemo, useEffect } from 'react';
import type { Personaje, EquipmentBonuses, AttributeBuildPreset } from '@/lib/types';
import { getCleanInitialPersonaje } from '@/lib/player-data';
import { recalculateStats } from '@/lib/stats';
import { LOGROS } from '@/lib/data/logros/logros';
import { useNotification } from './useNotification';

const getEmptyTrainingPersonaje = (basePersonaje: Personaje): Personaje => {
    const clean = getCleanInitialPersonaje(basePersonaje.userId, `[MÁSCARA] ${basePersonaje.nombre}`);
    return {
        ...clean,
        avatarUrl: basePersonaje.avatarUrl,
        imageHint: basePersonaje.imageHint,
    };
};

export function useCharacterLogic(
    initialData: Personaje | null,
    isTestMode: boolean = false,
) {
    const [personaje, setPersonaje] = useState<Personaje | null>(null);
    const { notify } = useNotification();
    
    useEffect(() => {
        if (initialData) {
            if (isTestMode) {
                try {
                    const savedTrainingData = sessionStorage.getItem('trainingPersonaje');
                    if (savedTrainingData) {
                        const parsedData = JSON.parse(savedTrainingData);
                        // Protocolo de Purga: si la máscara no tiene el nombre correcto, se considera corrupta.
                        if (parsedData.nombre?.startsWith('[MÁSCARA]')) {
                             setPersonaje(parsedData);
                        } else {
                            // Purga la data corrupta y crea una nueva.
                            const emptyTrainingPersonaje = getEmptyTrainingPersonaje(initialData);
                            sessionStorage.setItem('trainingPersonaje', JSON.stringify(emptyTrainingPersonaje));
                            setPersonaje(emptyTrainingPersonaje);
                        }
                    } else {
                        const emptyTrainingPersonaje = getEmptyTrainingPersonaje(initialData);
                        sessionStorage.setItem('trainingPersonaje', JSON.stringify(emptyTrainingPersonaje));
                        setPersonaje(emptyTrainingPersonaje);
                    }
                } catch (error) {
                    console.error("Failed to access sessionStorage or parse training data:", error);
                    const emptyTrainingPersonaje = getEmptyTrainingPersonaje(initialData);
                    setPersonaje(emptyTrainingPersonaje);
                }
            } else {
                setPersonaje(initialData);
            }
        } else if (!isTestMode) {
            setPersonaje(null);
        }
    }, [initialData, isTestMode]);


    const equipmentBonuses = useMemo(() => {
        if (!personaje) return {} as EquipmentBonuses;
        return recalculateStats(personaje).bonuses;
    }, [personaje]);

    const updatePersonajeStateAndStats = useCallback((updater: (p: Personaje) => Personaje | null) => {
        setPersonaje(p => {
            if (!p) return null;
            const newState = updater(p);
            if (!newState) return p;

            const { stats: newStats } = recalculateStats(newState);
            const finalState = { ...newState, statsDerivadas: newStats };
            
            return finalState;
        });
    }, []);
    
    const handleAttributeIncrease = useCallback((attr: keyof Personaje['atributos']) => {
        updatePersonajeStateAndStats(p => {
            if (!p || p.puntosDisponibles <= 0) return p;
            const hasAchievement = p.logros.includes(LOGROS.PRIMER_PUNTO_ASIGNADO.id);
            const newState = {
                ...p,
                puntosDisponibles: p.puntosDisponibles - 1,
                atributos: {
                  ...p.atributos,
                  [attr]: p.atributos[attr] + 1,
                },
                logros: hasAchievement ? p.logros : [...p.logros, LOGROS.PRIMER_PUNTO_ASIGNADO.id],
            };
            if (!hasAchievement) {
                notify({ title: "¡Logro Desbloqueado!", description: LOGROS.PRIMER_PUNTO_ASIGNADO.descripcion });
            }
            return newState;
        });
    }, [notify, updatePersonajeStateAndStats]);

    const handleSaveBuild = useCallback(() => {
        updatePersonajeStateAndStats(p => {
            if (!p) return null;
            const currentBuild: AttributeBuildPreset = {
                nombre: `${p.clase} - ${new Date().toLocaleDateString()}`,
                puntos: p.atributos,
            };
            notify({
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
    }, [notify, updatePersonajeStateAndStats]);
    
    const handleLoadBuild = useCallback(() => {
        updatePersonajeStateAndStats(p => {
            if (!p) return null;
            const savedBuild = p.buildsGuardadas[p.clase];
            if (!savedBuild) {
                notify({ variant: 'destructive', title: "Sin Build Guardada", description: `No tienes una build guardada para la clase ${p.clase}.` });
                return p;
            }

            const totalPointsInBuild = Object.values(savedBuild.puntos).reduce((sum, val) => sum + val, 0);
            const basePoints = Object.values(getCleanInitialPersonaje('','').atributos).reduce((sum, val) => sum + val, 0);
            const pointsFromLevels = (p.nivel - 1) * 5; // Asumiendo 5 puntos por nivel
            const totalAvailablePoints = basePoints + pointsFromLevels + p.puntosDisponibles;
            
            if (totalPointsInBuild > totalAvailablePoints) {
                 notify({ variant: 'destructive', title: "Puntos Insuficientes", description: `No tienes los puntos de atributo necesarios para cargar esta build.` });
                 return p;
            }
            
            const currentSpentPoints = Object.values(p.atributos).reduce((sum, val) => sum + val, 0) - basePoints;
            const newSpentPoints = totalPointsInBuild - basePoints;
            
            const newAvailablePoints = p.puntosDisponibles + (currentSpentPoints - newSpentPoints);

            notify({ title: "Build Cargada", description: `Tus atributos han sido reasignados a la build guardada.` });

            return {
                ...p,
                atributos: savedBuild.puntos,
                puntosDisponibles: newAvailablePoints
            };
        });
    }, [notify, updatePersonajeStateAndStats]);

    return { 
        personaje,
        setPersonaje, 
        equipmentBonuses,
        handleAttributeIncrease,
        handleSaveBuild,
        handleLoadBuild
    };
}
