
/**
 * @fileOverview Orquestador de Simulación 4.0: El Crisol Unificado.
 * Este componente ahora presenta una única interfaz integrada para la construcción de clases y la preparación del combate.
 */
'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Personaje, EquipmentItem, Habilidad, HabilidadAprendida, Enemy, BattleLogEntry, Zone, AttributeBuildPreset } from '@/lib/types';
import { useAuth } from './auth-provider';
import { Loader2, Swords, UserCheck, BookOpen, PlusCircle, RotateCcw, Save, Download, Database, Bot, Shield, Sparkles, ArrowLeft, CheckCircle, XCircle } from 'lucide-react';
import { useNotification } from '@/hooks/useNotification';
import { recalculateStats } from '@/lib/stats';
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
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { PlayerStatusCard } from './player-status-card';
import { ScrollArea } from './ui/scroll-area';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from './ui/tooltip';
import { Badge } from './ui/badge';
import Link from 'next/link';

const SOUL_MAP: Record<string, Partial<Personaje>> = {
    'codex-novice-test': NOVICE_SOUL,
    'codex-warrior-test': WARRIOR_SOUL,
    'codex-mage-test': MAGE_SOUL,
    'codex-priest-test': PRIEST_SOUL,
    'codex-ranger-test': RANGER_SOUL,
    'codex-assassin-test': ASSASSIN_SOUL,
};

const ENEMY_SOULS = [GOBLIN_DUMMY, INFERNAL_DRAGON_DUMMY];

const atributosCanónicos: (keyof Personaje['atributos'])[] = [
    'fuerza', 'agilidad', 'destreza', 'inteligencia', 'vitalidad', 'constitucion', 'suerte'
];


// --- Sub-componentes del Crisol ---

const AttributeManager = ({ personaje, onAttributeIncrease, onResetAttributes, onSaveBuild, onLoadBuild }: {
    personaje: Personaje;
    onAttributeIncrease: (attr: keyof Personaje['atributos']) => void;
    onResetAttributes: () => void;
    onSaveBuild: () => void;
    onLoadBuild: () => void;
}) => {
    return (
        <Card className='bg-secondary/30'>
            <CardHeader>
                <CardTitle>Atributos Primarios</CardTitle>
                <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center pt-2 gap-2'>
                    <CardDescription>Puntos: {personaje.puntosDisponibles}</CardDescription>
                    <TooltipProvider>
                        <div className="flex gap-2">
                            <Tooltip><TooltipTrigger asChild><Button onClick={onSaveBuild} size="icon" variant="outline"><Save/></Button></TooltipTrigger><TooltipContent><p>Guardar Build</p></TooltipContent></Tooltip>
                            <Tooltip><TooltipTrigger asChild><Button onClick={onLoadBuild} size="icon"><Download/></Button></TooltipTrigger><TooltipContent><p>Cargar Build</p></TooltipContent></Tooltip>
                            <Tooltip><TooltipTrigger asChild><Button onClick={onResetAttributes} size="icon" variant="destructive"><RotateCcw/></Button></TooltipTrigger><TooltipContent><p>Resetear Atributos</p></TooltipContent></Tooltip>
                        </div>
                    </TooltipProvider>
                </div>
            </CardHeader>
            <CardContent className="space-y-2">
                {atributosCanónicos.map((attr) => (
                    <div key={attr} className="flex items-center justify-between p-2 rounded-md bg-background/50">
                        <span className="font-semibold capitalize">{attr}</span>
                        <div className="flex items-center gap-4">
                            <span className="text-primary font-bold text-lg w-8 text-center">{personaje.atributos[attr] || 0}</span>
                            <Button size="icon" className="size-7" disabled={personaje.puntosDisponibles <= 0} onClick={() => onAttributeIncrease(attr)}><PlusCircle className="size-4" /></Button>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
};

const CodexSelector = ({ personaje, onClassChange }: { personaje: Personaje; onClassChange: (codex: EquipmentItem) => void; }) => {
    const allPlayerCodex = Array.from(new Map([...personaje.inventario.equipamiento.filter(i => i.type === 'codex'), ...(personaje.equipo.codex ? [personaje.equipo.codex] : [])].map(item => [item.id, item])).values());
    
    return (
        <Card className="bg-secondary/30">
            <CardHeader><CardTitle className="flex items-center gap-2"><BookOpen/>Santuario de Almas</CardTitle><CardDescription>Elige un alma para poseer al Maniquí.</CardDescription></CardHeader>
            <CardContent><ScrollArea className="h-48 pr-4"><div className="space-y-2">{allPlayerCodex.map(codex => (<Button key={codex.id} variant={personaje.equipo.codex?.id === codex.id ? 'default' : 'outline'} onClick={() => onClassChange(codex)} className="w-full">{codex.nombre.replace('(Prueba)', '').trim()}</Button>))}</div></ScrollArea></CardContent>
        </Card>
    );
};

const SavedBuildsViewer = ({ builds }: { builds: { [claseId: string]: AttributeBuildPreset } }) => {
    const savedBuildsArray = Object.entries(builds);
    return (
        <Card className='bg-secondary/30'>
            <CardHeader><CardTitle className="flex items-center gap-2"><Database/> Builds Guardadas (Sim)</CardTitle><CardDescription>Configuraciones guardadas para cada clase.</CardDescription></CardHeader>
            <CardContent><ScrollArea className="h-48 pr-4">{savedBuildsArray.length > 0 ? (savedBuildsArray.map(([claseId, build]) => (<div key={claseId} className="mb-4 p-2 rounded-md bg-background/30"><h4 className="font-bold text-primary">{build.nombre}</h4><div className="flex flex-wrap gap-2 mt-2">{atributosCanónicos.map(attr => (<Badge key={attr} variant="outline">{attr.substring(0,3).toUpperCase()}: {build.puntos[attr]}</Badge>))}</div></div>))) : (<p className="text-sm text-muted-foreground text-center pt-8">No tienes builds guardadas.</p>)}</ScrollArea></CardContent>
        </Card>
    );
};

const EnemySelector = ({ onSelect, currentEnemy }: { onSelect: (enemy: Enemy) => void, currentEnemy: Enemy | null }) => (
    <Card className='bg-secondary/30'>
        <CardHeader><CardTitle className='flex items-center gap-2'><Bot />Alma del Adversario</CardTitle><CardDescription>Elige el alma que poseerá al Maniquí enemigo.</CardDescription></CardHeader>
        <CardContent className='flex flex-col gap-2'>{ENEMY_SOULS.map(soul => (<Button key={soul.id} variant={currentEnemy?.id === soul.id ? 'default' : 'outline'} onClick={() => onSelect(soul)}>{soul.name}</Button>))}</CardContent>
    </Card>
);

// --- El Orquestador ---

export function TrainingDashboard() {
    const { user } = useAuth();
    const { notify } = useNotification();
    
    const [personaje, setPersonaje] = useState<Personaje | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [enemy, setEnemy] = useState<Enemy | null>(GOBLIN_DUMMY);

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
            const savedBuilds = p.buildsGuardadas;
            const newCharacterBase: Personaje = { ...MANNEQUIN_BLUEPRINT, ...soulToPossess, buildsGuardadas: savedBuilds } as Personaje;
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
            const newState = { ...p, puntosDisponibles: p.puntosDisponibles - 1, atributos: { ...p.atributos, [attr]: p.atributos[attr] + 1 } };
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
            const newState = { ...p, atributos: baseAttributes as Personaje['atributos'], puntosDisponibles: totalPoints };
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
            const currentBuild: AttributeBuildPreset = { nombre: `${p.clase} - Nivel ${p.nivel}`, puntos: p.atributos };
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
    
    if (isLoading || !personaje) {
        return <div className="flex min-h-screen flex-col items-center justify-center"><Loader2 className="h-16 w-16 animate-spin text-primary" /><p className="mt-4 text-lg">Cargando Simulación...</p></div>;
    }

    return (
        <div className="w-full max-w-7xl mx-auto p-4 md:p-8">
            <Card className="bg-black/30 backdrop-blur-sm border-white/10">
                 <CardHeader>
                    <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                        <div>
                            <CardTitle className="text-3xl text-glow-primary flex items-center gap-2"><UserCheck /> Crisol de Pruebas</CardTitle>
                            <CardDescription>Unifica el Banco de Clases y la Arena en un solo lugar.</CardDescription>
                        </div>
                        <Link href="/" passHref><Button variant="outline" className='shrink-0'><ArrowLeft className="mr-2"/> Volver a la Realidad</Button></Link>
                     </div>
                </CardHeader>
                <CardContent className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Columna Izquierda: Construcción del Héroe */}
                    <div className="lg:col-span-2 space-y-6">
                        <PlayerStatusCard personaje={personaje} />
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <CodexSelector personaje={personaje} onClassChange={handleClassChange} />
                            <AttributeManager personaje={personaje} onAttributeIncrease={handleAttributeIncrease} onResetAttributes={handleResetAttributes} onSaveBuild={handleSaveBuild} onLoadBuild={handleLoadBuild} />
                        </div>
                         <SavedBuildsViewer builds={personaje.buildsGuardadas} />
                    </div>

                    {/* Columna Derecha: Arena y Combate */}
                    <div className="lg:col-span-1 space-y-6">
                         <div>
                            <h3 className='text-xl font-bold mb-2 flex items-center gap-2'><Shield />Adversario Seleccionado</h3>
                            {enemy ? <PlayerStatusCard personaje={{...enemy, nombre: enemy.name, nivel: 0, job: {nivelJob:0, xpJob:0, xpSiguienteNivelJob: 0, puntosJob: 0}, statsDerivadas: {hpActual: enemy.hp, hpMax: enemy.maxHp, energiaMax:0, energiaActual: 0, manaMax:0, manaActual: 0, ppMax:0, ppActual: 0, ataqueFisicoMin: 0, ataqueFisicoMax: 0, ataqueMagicoMin: 0, ataqueMagicoMax: 0, defensaFisica: 0, defensaMagica: 0, evasion: 0, precision: 0, probCritico: 0, dañoCritico: 0, velocidadAtaque: 0, pasos: 0, resistenciaVeneno: 0, resistenciaParalisis: 0, resistenciaPetrificacion: 0, resistenciaSangrado: 0, resistenciaQuemadura: 0, resistenciaSilencio: 0, resistenciaCeguera: 0, resistenciaConfusion: 0, resistenciaSueño: 0, resistenciaMaldicion: 0 }, xpSiguienteNivel: 0, apodo:'', clase: enemy.enemyType, raza:'', xp:0 } as any} /> : <p>Ninguno</p>}
                        </div>
                        <EnemySelector onSelect={setEnemy} currentEnemy={enemy} />
                        <Link href="/training/battle" passHref className="w-full">
                            <Button className="w-full" disabled={!enemy}>
                                <Swords className="mr-2" />
                                Entrar en la Arena
                            </Button>
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

