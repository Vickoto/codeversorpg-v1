/**
 * @fileOverview Orquestador de Simulación 2.0: El Cerebro Renacido.
 * Este componente es el núcleo de todas las simulaciones. Gestiona el estado
 * del personaje de prueba, el cambio de almas (clases), la selección de enemigos
 * y el flujo completo de la batalla.
 */
'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Personaje, EquipmentItem, Habilidad, HabilidadAprendida, Enemy, BattleLogEntry, Zone } from '@/lib/types';
import { useAuth } from './auth-provider';
import { Loader2 } from 'lucide-react';
import { useNotification } from '@/hooks/useNotification';
import { recalculateStats } from '@/lib/stats';
import { calculateSkillDamage } from '@/lib/combat';

import { MANNEQUIN_BLUEPRINT } from '@/lib/data/test/personajes/mannequin';
import { NOVICE_SOUL } from '@/lib/data/test/personajes/novice_soul';
import { WARRIOR_SOUL } from '@/lib/data/test/personajes/warrior_soul';
import { MAGE_SOUL } from '@/lib/data/test/personajes/mage_soul';
import { PRIEST_SOUL } from '@/lib/data/test/personajes/priest_soul';
import { RANGER_SOUL } from '@/lib/data/test/personajes/ranger_soul';
import { ASSASSIN_SOUL } from '@/lib/data/test/personajes/assassin_soul';

import { GOBLIN_DUMMY } from '@/lib/data/monsters/test/goblin_dummy';
import { INFERNAL_DRAGON_DUMMY } from '@/lib/data/monsters/test/infernal_dragon_dummy';

import { ALL_NOVICE_SKILLS } from '@/lib/data/skills/novice';
import { ALL_WARRIOR_SKILLS } from '@/lib/data/skills/warrior';
import { ALL_MAGE_SKILLS } from '@/lib/data/skills/mage';
import { ALL_PRIEST_SKILLS } from '@/lib/data/skills/priest';
import { ALL_RANGER_SKILLS } from '@/lib/data/skills/ranger';
import { ALL_ASSASSIN_SKILLS } from '@/lib/data/skills/assassin';

import { BattleArena } from './battle-arena';

const ALL_SKILLS_MAP: Record<string, Habilidad> = [
    ...ALL_NOVICE_SKILLS, ...ALL_WARRIOR_SKILLS, ...ALL_MAGE_SKILLS, 
    ...ALL_PRIEST_SKILLS, ...ALL_RANGER_SKILLS, ...ALL_ASSASSIN_SKILLS
].reduce((acc, skill) => {
    acc[skill.id] = skill;
    return acc;
}, {} as Record<string, Habilidad>);


const SOUL_MAP: Record<string, Partial<Personaje>> = {
    [GOBLIN_DUMMY.id]: GOBLIN_DUMMY,
    [INFERNAL_DRAGON_DUMMY.id]: INFERNAL_DRAGON_DUMMY,
};

type View = 'arena' | 'battle';

type TrainingDashboardProps = {
    initialView?: View;
}

export function TrainingDashboard({ initialView = 'arena' }: TrainingDashboardProps) {
    const { user } = useAuth();
    const { notify } = useNotification();
    
    const [currentView, setCurrentView] = useState<View>(initialView);
    const [personaje, setPersonaje] = useState<Personaje | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    
    const [enemy, setEnemy] = useState<Enemy | null>(GOBLIN_DUMMY);
    const [battleLog, setBattleLog] = useState<BattleLogEntry[]>([]);
    const [damageEvents, setDamageEvents] = useState<any[]>([]);
    const [winner, setWinner] = useState<'player' | 'enemy' | null>(null);
    const [isPlayerTurn, setIsPlayerTurn] = useState(true);

    const updateCharacter = useCallback((updater: (p: Personaje) => Personaje, fromBattle: boolean = false) => {
        setPersonaje(p => {
            if (!p) return null;
            let p_copy = JSON.parse(JSON.stringify(p));
            if (!p_copy.habilidadesPasivasEquipadas) p_copy.habilidadesPasivasEquipadas = [];
            const updated = updater(p_copy);
            const { stats, bonuses } = recalculateStats(updated);
            updated.statsDerivadas = stats;
            if (!fromBattle) {
                 sessionStorage.setItem('trainingPersonaje', JSON.stringify(updated));
            }
            return updated;
        });
    }, []);

    const equipmentBonuses = useMemo(() => {
        if (!personaje) return {};
        return recalculateStats(personaje).bonuses;
    }, [personaje]);

    useEffect(() => {
        if (user) {
            const savedState = sessionStorage.getItem('trainingPersonaje');
            if (savedState) {
                setPersonaje(JSON.parse(savedState));
            } else {
                // Si no hay estado guardado, creamos un Novato por defecto
                 const soulToPossess = NOVICE_SOUL;
                 const newCharacterBase: Partial<Personaje> = { ...MANNEQUIN_BLUEPRINT, ...soulToPossess };
                 const { stats } = recalculateStats(newCharacterBase as Personaje);
                 newCharacterBase.statsDerivadas = stats;
                 setPersonaje(newCharacterBase as Personaje);
                 sessionStorage.setItem('trainingPersonaje', JSON.stringify(newCharacterBase));
            }
            setIsLoading(false);
        }
    }, [user]);

    const addBattleLogEntry = useCallback((message: string) => {
        setBattleLog(prev => [{ id: crypto.randomUUID(), message }, ...prev]);
    }, []);

    const addDamageEvent = useCallback((amount: number, type: any, isPlayerTarget: boolean) => {
        const id = crypto.randomUUID();
        setDamageEvents(prev => [...prev, { id, amount, type, isPlayerTarget }]);
        setTimeout(() => setDamageEvents(prev => prev.filter(e => e.id !== id)), 2000);
    }, []);

    const handlePlayerAttack = useCallback((skillId?: string) => {
        if (!personaje || !enemy || !isPlayerTurn) return;

        const skillToUse = skillId ? ALL_SKILLS_MAP[skillId] : PRIMEROS_PASOS;
        if (!skillToUse) return;

        setIsPlayerTurn(false);
        
        // Simulación de tirada
        const roll = Math.floor(Math.random() * 7) + 1;
        let damageType: 'damage-min' | 'damage-max' | 'damage-crit' = 'damage-min';
        if (roll >= 5) damageType = 'damage-max';
        if (roll === 7) damageType = 'damage-crit';
        
        let finalDamage = 0;

        if (skillToUse.tipo === 'Curación') {
            const learnedInfo = personaje.habilidadesAprendidas.find(hs => hs.habilidadId === skillToUse.id);
            const { min: healAmount } = calculateSkillDamage(personaje, skillToUse, learnedInfo, equipmentBonuses);
            addBattleLogEntry(`${personaje.nombre} usa ${skillToUse.nombre} y se cura ${healAmount} HP.`);
            addDamageEvent(healAmount, 'heal', true);
            updateCharacter(p => {
                p.statsDerivadas.hpActual = Math.min(p.statsDerivadas.hpMax, p.statsDerivadas.hpActual + healAmount);
                return p;
            }, true);
        } else {
             const learnedInfo = personaje.habilidadesAprendidas.find(hs => hs.habilidadId === skillToUse.id);
            const { min, max } = calculateSkillDamage(personaje, skillToUse, learnedInfo, equipmentBonuses);
            
            finalDamage = damageType === 'damage-min' ? min : max;
            if (damageType === 'damage-crit') {
                finalDamage = Math.floor(finalDamage * 1.5);
            }

            addBattleLogEntry(`${personaje.nombre} usa ${skillToUse.nombre} e inflige ${finalDamage} de daño a ${enemy.name}.`);
            addDamageEvent(finalDamage, damageType, false);
            
            setEnemy(e => {
                if (!e) return null;
                const newHp = e.hp - finalDamage;
                if (newHp <= 0) {
                    setWinner('player');
                    addBattleLogEntry(`${enemy.name} ha sido derrotado!`);
                }
                return { ...e, hp: newHp };
            });
        }
        
        setTimeout(() => {
            if (enemy && enemy.hp > finalDamage) {
                // Turno del enemigo
            }
        }, 1500);

    }, [personaje, enemy, isPlayerTurn, addBattleLogEntry, addDamageEvent, updateCharacter, equipmentBonuses]);

    const handleStartBattle = (selectedEnemy: Enemy) => {
        setEnemy(selectedEnemy);
        setCurrentView('battle');
        setWinner(null);
        setBattleLog([]);
        setDamageEvents([]);
        setIsPlayerTurn(true);
        updateCharacter(p => ({...p, statsDerivadas: {...p.statsDerivadas, hpActual: p.statsDerivadas.hpMax}}));
    };

    const handleReturnToArena = () => {
        setCurrentView('arena');
    };
    
    if (isLoading || !personaje) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
                <p className="mt-4 text-lg">Cargando Simulación...</p>
            </div>
        );
    }

    return (
        <div className="w-full h-full p-4 md:p-8">
            <BattleArena 
                personaje={personaje}
                selectedEnemy={enemy}
                onSelectEnemy={setEnemy}
                onStartBattle={handleStartBattle}
                onPlayerAttack={handlePlayerAttack}
                battleLog={battleLog}
                damageEvents={damageEvents}
                winner={winner}
                isPlayerTurn={isPlayerTurn}
                currentView={currentView}
                onReturnToArena={handleReturnToArena}
            />
        </div>
    );
}
