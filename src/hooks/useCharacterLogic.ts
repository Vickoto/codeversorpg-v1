/**
 * @fileOverview Este es nuestro primer "custom hook".
 * Encapsula la lógica de estado más fundamental del personaje,
 * como un primer paso hacia una arquitectura más modular.
 */

'use client';

import { useState, useCallback, useEffect, useMemo } from 'react';
import type { Personaje, EquipmentBonuses } from '@/lib/types';
import { updatePlayerData } from '@/lib/player-data';
import { recalculateStats } from '@/lib/stats';
import { getInitialPersonaje } from '@/components/rpg-dashboard';

const getEmptyTrainingPersonaje = (basePersonaje: Personaje): Personaje => {
    const trainingCopy = JSON.parse(JSON.stringify(getInitialPersonaje(basePersonaje.userId, basePersonaje.nombre)));
    
    trainingCopy.nombre = `${basePersonaje.nombre} (Simulación)`;
    trainingCopy.avatarUrl = basePersonaje.avatarUrl;
    trainingCopy.bannerUrl = basePersonaje.bannerUrl;
    trainingCopy.imageHint = basePersonaje.imageHint;
    
    trainingCopy.inventario = { consumibles: [], materiales: [], objetosClave: [], equipamiento: [], otro: [] };
    trainingCopy.equipo = { cabeza: null, hombros: null, pecho: null, guantes: null, piernas: null, pies: null, arma: null, escudo: null, armaDosManos: null, amuleto: null, anillo1: null, capa: null, aretes: null, codex: null };
    trainingCopy.codex = 0;
    
    return trainingCopy;
};


export function useCharacterLogic(
    initialPersonaje: Personaje | null,
    isTrainingMode: boolean,
    user: any | null
) {
    const [personaje, setPersonaje] = useState<Personaje | null>(initialPersonaje);
    const [trainingPersonaje, setTrainingPersonaje] = useState<Personaje | null>(null);

    // Load initial data for both real and training characters
    useEffect(() => {
        setPersonaje(initialPersonaje);
        if (isTrainingMode) {
            const savedTrainingData = sessionStorage.getItem('trainingPersonaje');
            if (savedTrainingData) {
                setTrainingPersonaje(JSON.parse(savedTrainingData));
            } else if (initialPersonaje) {
                setTrainingPersonaje(getEmptyTrainingPersonaje(initialPersonaje));
            }
        }
    }, [initialPersonaje, isTrainingMode]);
    
    const activePersonaje = isTrainingMode ? trainingPersonaje : personaje;

    const { stats, bonuses: equipmentBonuses } = useMemo(() => {
        if (!activePersonaje) return { stats: null, bonuses: {} };
        return recalculateStats(activePersonaje);
    }, [activePersonaje]);

    const updatePersonajeState = useCallback((updater: (p: Personaje) => Personaje) => {
        const stateSetter = isTrainingMode ? setTrainingPersonaje : setPersonaje;

        stateSetter(p => {
            if (!p) return null;
            const newState = updater(p);
            
            if (!isTrainingMode && user) {
                updatePlayerData(user.uid, newState);
            }
            return newState;
        });

    }, [user, isTrainingMode]);
    
    useEffect(() => {
        if (isTrainingMode && trainingPersonaje) {
            sessionStorage.setItem('trainingPersonaje', JSON.stringify(trainingPersonaje));
        }
    }, [trainingPersonaje, isTrainingMode]);

    return { personaje, trainingPersonaje, updatePersonajeState, equipmentBonuses };
}
