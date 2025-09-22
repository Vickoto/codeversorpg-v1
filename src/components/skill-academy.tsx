/**
 * @fileOverview La Academia de Habilidades (v0.0 - Purgado).
 * El contenido de este archivo ha sido purgado por orden directa del Arquitecto.
 * Estamos a la espera de nuevas directivas para la reconstrucción del Grimorio.
 */

'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export function SkillAcademy() {
    return (
        <Card className="bg-black/30 backdrop-blur-sm border-dashed border-destructive">
            <CardHeader>
                <CardTitle className="text-destructive">Grimorio Purgado</CardTitle>
                <CardDescription>
                    La Academia de Habilidades ha sido sellada y su contenido purgado por orden del Arquitecto.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-center text-muted-foreground p-8">Esperando nuevas directivas para la reconstrucción...</p>
            </CardContent>
        </Card>
    );
}
