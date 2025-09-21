
/**
 * @fileOverview Orquestador de Simulación 3.0: El Cerebro Restaurado.
 * Este componente vuelve a ser el núcleo de todas las simulaciones,
 * gestionando el cambio de vistas y toda la lógica de personaje y combate.
 */
'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Personaje, EquipmentItem, Habilidad, HabilidadAprendida, Enemy, BattleLogEntry, Zone, AttributeBuildPreset } from '@/lib/types';
import { useAuth } from './auth-provider';
import { Loader2 } from 'lucide-react';
import { useNotification } from '@/hooks/useNotification';
import { recalculateStats } from '@/lib/stats';
import { calculateSkillDamage } from '@/lib/combat';
import { Button } from './ui/button';
import { MANNEQUIN_BLUEPRINT } from '@/lib/data/test/personajes/mannequin';
import { NOVICE_SOUL } from '@/lib/data/test/personajes/novice_soul';
import { WARRIOR_SOUL } from '@/lib/data/test/personajes/warrior_soul';
import { MAGE_SOUL } from '@/lib/data/test/personajes/mage_soul';
import { PRIEST_SOUL } from '@/lib/data/test/personajes/priest_soul';
import { RANGER_SOUL } from '@/lib/data/test/personajes/ranger_soul';
import { ASSASSIN_SOUL } from '@/lib/data/test/personajes/assassin_soul';

import { GOBLIN_DUMMY } from '@/lib/data/monsters/test/goblin_dummy';
import { INFERNAL_DRAGON_DUMMY } from '@/lib/data/monsters/test/infernal_dragon_dummy';
import { PRIMEROS_PASOS } from '@/lib/data/skills/novice';
import { ALL_TEST_CODEX } from '@/lib/data/test/codex_test';

import { BattleArena } from './battle-arena';
import { ClassBuilder } from './class-builder';
// Importaremos SkillAcademy y SimulationArmory en futuras fases.

const SOUL_MAP: Record<string, Partial<Personaje>> = {
    'codex-novice-test': NOVICE_SOUL,
    'codex-warrior-test': WARRIOR_SOUL,
    'codex-mage-test': MAGE_SOUL,
    'codex-priest-test': PRIEST_SOUL,
    'codex-ranger-test': RANGER_SOUL,
    'codex-assassin-test': ASSASSIN_SOUL,
};

const ALL_SKILLS_MAP: Record<string, Habilidad> = {}; // Se llenará en el futuro


type View = 'arena' | 'battle' | 'class-builder'; // | 'skill-academy' | 'armory'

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
                 const soulToPossess = NOVICE_SOUL;
                 const newCharacterBase: Personaje = { ...MANNEQUIN_BLUEPRINT, ...soulToPossess } as Personaje;
                 const { stats } = recalculateStats(newCharacterBase);
                 newCharacterBase.statsDerivadas = stats;
                 setPersonaje(newCharacterBase);
                 sessionStorage.setItem('trainingPersonaje', JSON.stringify(newCharacterBase));
            }
            setIsLoading(false);
        }
    }, [user]);

    const handleClassChange = useCallback((codex: EquipmentItem) => {
        setPersonaje(p => {
            if (!p) return null;
            const soulToPossess = SOUL_MAP[codex.id];
            if (!soulToPossess) return p;

            const savedBuilds = p.buildsGuardadas; // Salvar la memoria

            const newCharacterBase: Personaje = { 
                ...MANNEQUIN_BLUEPRINT, 
                ...soulToPossess,
                buildsGuardadas: savedBuilds, // Inyectar la memoria
            } as Personaje;

            const { stats } = recalculateStats(newCharacterBase);
            newCharacterBase.statsDerivadas = stats;
            sessionStorage.setItem('trainingPersonaje', JSON.stringify(newCharacterBase));
            notify({ title: `Alma Cambiada: ${newCharacterBase.clase}`, description: 'El Maniquí ha sido poseído por una nueva esencia.' });
            return newCharacterBase;
        });
    }, [notify]);
    
    const handleAttributeIncrease = useCallback((attr: keyof Personaje['atributos']) => {
        setPersonaje(p => {
            if (!p || p.puntosDisponibles <= 0) return p;
            const newState = {
                ...p,
                puntosDisponibles: p.puntosDisponibles - 1,
                atributos: { ...p.atributos, [attr]: p.atributos[attr] + 1 },
            };
            const { stats } = recalculateStats(newState);
            newState.statsDerivadas = stats;
            sessionStorage.setItem('trainingPersonaje', JSON.stringify(newState));
            return newState;
        });
    }, []);

    const handleResetAttributes = useCallback(() => {
        setPersonaje(p => {
            if (!p) return null;
            const soul = SOUL_MAP[p.equipo.codex?.id || 'codex-novice-test'] || NOVICE_SOUL;
            const baseAttributes = soul.atributos;
            const totalPoints = (p.nivel - 1);
            
            const newState = {
                ...p,
                atributos: baseAttributes as Personaje['atributos'],
                puntosDisponibles: totalPoints,
            };
            const { stats } = recalculateStats(newState);
            newState.statsDerivadas = stats;
            sessionStorage.setItem('trainingPersonaje', JSON.stringify(newState));
            notify({ title: 'Atributos Reseteados', description: 'Los puntos han sido devueltos.'});
            return newState;
        });
    }, [notify]);

    const handleSaveBuild = useCallback(() => {
        setPersonaje(p => {
            if (!p) return null;
            const currentBuild: AttributeBuildPreset = {
                nombre: `${p.clase} - Nivel ${p.nivel}`,
                puntos: p.atributos,
            };
            const newBuilds = { ...p.buildsGuardadas, [p.clase]: currentBuild };
            const newState = { ...p, buildsGuardadas: newBuilds };
            sessionStorage.setItem('trainingPersonaje', JSON.stringify(newState));
            notify({ title: "Build Guardada", description: `Tu distribución para ${p.clase} ha sido memorizada.` });
            return newState;
        });
    }, [notify]);

    const handleLoadBuild = useCallback(() => {
        setPersonaje(p => {
            if (!p) return null;
            const savedBuild = p.buildsGuardadas[p.clase];
            if (!savedBuild) {
                notify({ variant: 'destructive', title: "Sin Build Guardada", description: `No tienes una build para la clase ${p.clase}.` });
                return p;
            }

            const totalPointsInBuild = Object.values(savedBuild.puntos).reduce((sum, val) => sum + val, 0);
            const basePoints = Object.values((SOUL_MAP[p.equipo.codex?.id || 'codex-novice-test'] || NOVICE_SOUL).atributos || {}).reduce((sum, val) => sum + val, 0);
            const pointsSpent = totalPointsInBuild - basePoints;

            const newState = { ...p, atributos: savedBuild.puntos, puntosDisponibles: (p.nivel - 1) - pointsSpent };
            const { stats } = recalculateStats(newState);
            newState.statsDerivadas = stats;
            sessionStorage.setItem('trainingPersonaje', JSON.stringify(newState));
            notify({ title: "Build Cargada", description: `Tus atributos para ${p.clase} han sido restaurados.` });
            return newState;
        });
    }, [notify]);
    

    const handlePlayerAttack = (skillId?: string) => { /* Lógica de batalla futura */ };

    const handleStartBattle = (selectedEnemy: Enemy) => {
        setEnemy({ ...selectedEnemy, hp: selectedEnemy.maxHp });
        setCurrentView('battle');
        setWinner(null);
        setBattleLog([{ id: crypto.randomUUID(), message: `¡Comienza la simulación contra ${selectedEnemy.name}!` }]);
        setDamageEvents([]);
        setIsPlayerTurn(true);
        // Restaurar HP del personaje
        setPersonaje(p => {
            if (!p) return null;
            const newState = {...p, statsDerivadas: {...p.statsDerivadas, hpActual: p.statsDerivadas.hpMax}};
            sessionStorage.setItem('trainingPersonaje', JSON.stringify(newState));
            return newState;
        });
    };

    const handleReturnToArena = () => setCurrentView('arena');
    
    if (isLoading || !personaje) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
                <p className="mt-4 text-lg">Cargando Simulación...</p>
            </div>
        );
    }

    const renderView = () => {
        switch(currentView) {
            case 'class-builder':
                return <ClassBuilder 
                            personaje={personaje} 
                            onClassChange={handleClassChange}
                            onAttributeIncrease={handleAttributeIncrease}
                            onResetAttributes={handleResetAttributes}
                            onSaveBuild={handleSaveBuild}
                            onLoadBuild={handleLoadBuild}
                            onViewChange={setCurrentView}
                       />;
            case 'battle':
                 return <BattleArena 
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
                />;
            case 'arena':
            default:
                return <BattleArena 
                    personaje={personaje}
                    selectedEnemy={enemy}
                    onSelectEnemy={setEnemy}
                    onStartBattle={handleStartBattle}
                    onPlayerAttack={handlePlayerAttack}
                    battleLog={battleLog}
                    damageEvents={damageEvents}
                    winner={winner}
                    isPlayerTurn={isPlayerTurn}
                    currentView={'arena'}
                    onReturnToArena={handleReturnToArena}
                />;
        }
    }


    return (
        <div className="w-full h-full p-4 md:p-8">
            {currentView !== 'battle' && (
                <div className='flex justify-center gap-4 mb-8'>
                    <Button variant={currentView === 'arena' ? 'default' : 'outline'} onClick={() => setCurrentView('arena')}>Arena</Button>
                    <Button variant={currentView === 'class-builder' ? 'default' : 'outline'} onClick={() => setCurrentView('class-builder')}>Banco de Clases</Button>
                </div>
            )}
            {renderView()}
        </div>
    );
}
