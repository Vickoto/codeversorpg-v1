/**
 * @fileOverview Este hook encapsula toda la lógica de estado del personaje para el MUNDO REAL.
 * Ya no contiene lógica de simulación.
 */

'use client';

import { useState, useCallback, useMemo, useEffect } from 'react';
import type { Personaje, EquipmentBonuses, AttributeBuildPreset } from '@/lib/types';
import { getCleanInitialPersonaje } from '@/lib/player-data';
import { recalculateStats } from '@/lib/stats';
import { LOGROS } from '@/lib/data/logros/logros';
import { useNotification } from './useNotification';

export function useCharacterLogic(
    initialData: Personaje | null
) {
    const [personaje, setPersonaje] = useState<Personaje | null>(initialData);
    const { notify } = useNotification();

    useEffect(() => {
        if (initialData) {
            setPersonaje(initialData);
        }
    }, [initialData]);

    const equipmentBonuses = useMemo(() => {
        if (!personaje) return {} as EquipmentBonuses;
        return recalculateStats(personaje).bonuses;
    }, [personaje]);

    const handleAttributeIncrease = useCallback((attr: keyof Personaje['atributos']) => {
        setPersonaje(p => {
            if (!p || p.puntosDisponibles <= 0) return p;
            const hasAchievement = p.logros.includes(LOGROS.PRIMER_PUNTO_ASIGNADO.id);
            const newState = {
                ...p,
                puntosDisponibles: p.puntosDisponibles - 1,
                atributos: { ...p.atributos, [attr]: p.atributos[attr] + 1 },
                logros: hasAchievement ? p.logros : [...p.logros, LOGROS.PRIMER_PUNTO_ASIGNADO.id],
            };
            if (!hasAchievement) {
                notify({ title: "¡Logro Desbloqueado!", description: LOGROS.PRIMER_PUNTO_ASIGNADO.descripcion });
            }
            const { stats } = recalculateStats(newState);
            return { ...newState, statsDerivadas: stats };
        });
    }, [notify, setPersonaje]);

    const handleSaveBuild = useCallback(() => {
        setPersonaje(p => {
            if (!p) return null;
            const currentBuild: AttributeBuildPreset = {
                nombre: `${p.clase} - ${new Date().toLocaleDateString()}`,
                puntos: p.atributos,
            };
            notify({ title: "Build Guardada", description: `Tu distribución de atributos para ${p.clase} ha sido guardada.` });
            return { ...p, buildsGuardadas: { ...p.buildsGuardadas, [p.clase]: currentBuild } };
        });
    }, [notify, setPersonaje]);
    
    const handleLoadBuild = useCallback(() => {
        setPersonaje(p => {
            if (!p) return null;
            const savedBuild = p.buildsGuardadas[p.clase];
            if (!savedBuild) {
                notify({ variant: 'destructive', title: "Sin Build Guardada", description: `No tienes una build para la clase ${p.clase}.` });
                return p;
            }
            
            notify({ title: "Build Cargada", description: `Tus atributos han sido reasignados.` });
            const { stats } = recalculateStats({ ...p, atributos: savedBuild.puntos });
            return { ...p, atributos: savedBuild.puntos, statsDerivadas: stats };
        });
    }, [notify, setPersonaje]);

    return { 
        personaje,
        setPersonaje, 
        equipmentBonuses,
        handleAttributeIncrease,
        handleSaveBuild,
        handleLoadBuild
    };
}
