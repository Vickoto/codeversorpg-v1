
'use client';

import type { Personaje } from '@/lib/types';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

type PlayerStatusCardProps = {
    personaje: Personaje;
};

export function PlayerStatusCard({ personaje }: PlayerStatusCardProps) {
    const hpPercentage = (personaje.statsDerivadas.hpActual / personaje.statsDerivadas.hpMax) * 100;
    const xpPercentage = (personaje.xp / personaje.xpSiguienteNivel) * 100;
    const jobXpPercentage = (personaje.job.xpJob / personaje.job.xpSiguienteNivelJob) * 100;


    return (
        <Card className="bg-secondary/30 mb-4">
            <CardContent className="p-4 flex flex-col sm:flex-row items-center gap-4">
                <Image
                    src={personaje.avatarUrl}
                    alt={personaje.nombre}
                    width={64}
                    height={64}
                    className="rounded-full border-2 border-primary"
                    data-ai-hint={personaje.imageHint}
                />
                <div className="flex-grow space-y-2 w-full">
                    <div className='flex justify-between items-baseline'>
                        <h3 className="text-xl font-bold text-glow-primary">{personaje.nombre}</h3>
                        <div className='text-right'>
                            <span className="text-sm font-semibold">Nivel {personaje.nivel}</span>
                            <span className="text-xs text-muted-foreground block">Job Lv. {personaje.job.nivelJob} ({personaje.clase})</span>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between font-mono text-xs mb-1">
                            <span>HP</span>
                            <span>{Math.ceil(personaje.statsDerivadas.hpActual)}/{personaje.statsDerivadas.hpMax}</span>
                        </div>
                        <Progress value={hpPercentage} className="h-3" />
                    </div>
                     <div>
                        <div className="flex justify-between font-mono text-xs mb-1">
                            <span>XP</span>
                            <span>{personaje.xp}/{personaje.xpSiguienteNivel}</span>
                        </div>
                        <Progress value={xpPercentage} className="h-3 [&>div]:bg-yellow-400" />
                    </div>
                     <div>
                        <div className="flex justify-between font-mono text-xs mb-1 text-purple-300">
                            <span>Job XP</span>
                            <span>{personaje.job.xpJob}/{personaje.job.xpSiguienteNivelJob}</span>
                        </div>
                        <Progress value={jobXpPercentage} className="h-3 [&>div]:bg-purple-500" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
