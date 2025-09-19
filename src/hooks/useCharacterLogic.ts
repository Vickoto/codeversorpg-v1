/**
 * @fileOverview Este es nuestro primer "custom hook".
 * Encapsula la lógica de estado más fundamental del personaje,
 * como un primer paso hacia una arquitectura más modular.
 */

'use client';

import { useState, useCallback, useEffect } from 'react';
import type { Personaje, RecalculatedStats, EquipmentBonuses } from '@/lib/types';
import { updatePlayerData } from '@/lib/player-data';

export function useCharacterLogic(
    initialPersonaje: Personaje | null,
    isTrainingMode: boolean,
    recalculateStats: (p: Personaje) => RecalculatedStats,
    setEquipmentBonuses: (bonuses: EquipmentBonuses) => void,
    user: any | null
    ) {
    
    const [personaje, setPersonaje] = useState<Personaje | null>(initialPersonaje);

    useEffect(() => {
        setPersonaje(initialPersonaje);
    }, [initialPersonaje]);

    const updatePersonajeState = useCallback((updater: (p: Personaje) => Personaje) => {
        setPersonaje(p => {
            if (!p) return null;
            let newPersonajeState = updater(p);
            const { stats, bonuses } = recalculateStats(newPersonajeState);
            newPersonajeState.statsDerivadas = stats;
            setEquipmentBonuses(bonuses);
            
            if (!isTrainingMode && user) {
                updatePlayerData(user.uid, newPersonajeState);
            }
            return newPersonajeState;
        });
    }, [user, isTrainingMode, recalculateStats, setEquipmentBonuses]);


    return { personaje, updatePersonajeState, setPersonaje };
}
