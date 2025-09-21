'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Hammer } from 'lucide-react';

export function BattleScene() {

    return (
        <div className="relative w-full aspect-video rounded-lg overflow-hidden border-2 border-dashed border-primary/50 shadow-lg bg-black flex items-center justify-center">
            <Card className="bg-black/50 backdrop-blur-sm border-white/10 text-center">
                <CardHeader>
                    <CardTitle className="flex items-center justify-center gap-2 text-glow-primary">
                        <Hammer />
                        Arena en Reconstrucción
                    </CardTitle>
                    <CardDescription>
                        Esperando directivas del Arquitecto para la nueva forja.
                    </CardDescription>
                </CardHeader>
            </Card>
        </div>
    );
}
