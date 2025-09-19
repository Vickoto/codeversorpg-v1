

/**
 * @fileOverview Este hook encapsula toda la lógica de estado del personaje.
 */

'use client';

import { useState, useCallback, useMemo, useEffect } from 'react';
import type { Personaje, EquipmentBonuses, AttributeBuildPreset } from '@/lib/types';
import { updatePlayerData, getInitialPersonaje } from '@/lib/player-data';
import { recalculateStats } from '@/lib/stats';
import { useToast } from './use-toast';
import { LOGROS } from '@/lib/data/logros/logros';

export function useCharacterLogic(
    initialData: Personaje | null
) {
    const [personaje, setPersonaje] = useState<Personaje | null>(initialData);
    const { toast } = useToast();

    useEffect(() => {
        // Guardián Anti-Eco: Compara el estado actual con los datos iniciales antes de actualizar.
        // Esto previene la doble ejecución de `setPersonaje` en modo estricto de React,
        // que causaba la duplicación de toasts y otros efectos secundarios.
        if (initialData && JSON.stringify(initialData) !== JSON.stringify(personaje)) {
            setPersonaje(initialData);
        }
    }, [initialData, personaje]);

    const equipmentBonuses = useMemo(() => {
        if (!personaje) return {} as EquipmentBonuses;
        return recalculateStats(personaje).bonuses;
    }, [personaje]);

    const updatePersonajeState = useCallback((updater: (p: Personaje) => Personaje | null) => {
        setPersonaje(p => {
            if (!p) return null;
            const newState = updater(p);
            if (!newState) return p;

            const { stats: newStats } = recalculateStats(newState);
            const finalState = { ...newState, statsDerivadas: newStats };
            
            if (finalState.userId) {
                updatePlayerData(finalState.userId, finalState);
            }
            return finalState;
        });
    }, []);
    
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
                logros: hasAchievement ? p.logros : [...p.logros, LOGROS.PRIMER_PUNTO_ASIGNADO.id],
            };
            if (!hasAchievement) {
                toast({ title: "¡Logro Desbloqueado!", description: LOGROS.PRIMER_PUNTO_ASIGNADO.descripcion });
            }
            return newState;
        });
    }, [toast, updatePersonajeState]);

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
        personaje,
        updatePersonajeState, 
        equipmentBonuses,
        handleAttributeIncrease,
        handleSaveBuild,
        handleLoadBuild
    };
}
