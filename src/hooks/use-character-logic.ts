/**
 * @fileOverview Este es nuestro primer "custom hook".
 * Encapsulará una pequeña parte de la lógica del personaje,
 * como un primer paso hacia una arquitectura más modular.
 */

'use client';

import { useState, useCallback } from 'react';
import type { Personaje } from '@/lib/types';

export function useCharacterLogic(initialPersonaje: Personaje) {
    const [personaje, setPersonaje] = useState<Personaje>(initialPersonaje);

    const updatePersonaje = useCallback((updater: (p: Personaje) => Personaje) => {
        setPersonaje(updater);
    }, []);

    // Por ahora, este hook solo gestiona el estado, pero en el futuro
    // podríamos mover aquí funciones como `handleAttributeIncrease`.

    return { personaje, updatePersonaje };
}
