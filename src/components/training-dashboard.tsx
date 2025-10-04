/**
 * @fileOverview El Crisol Renacido (v700.0 - Protocolo de Tierra Quemada).
 * Se ha purgado el contenido corrupto y se ha reemplazado por un lienzo en blanco
 * para diagnosticar un error fundamental en la carga de la simulación.
 */

'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Swords } from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';
import { ArrowLeft } from 'lucide-react';


export default function TrainingDashboard() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
        <Card className="w-full max-w-lg bg-black/30 backdrop-blur-sm border-white/10">
            <CardHeader className="text-center">
                 <div className="flex justify-center mb-4">
                    <Swords className="size-16 text-primary" />
                 </div>
                <CardTitle className="text-3xl font-bold text-glow-primary">
                    Bienvenido al Crisol Renacido
                </CardTitle>
                <CardDescription className="text-lg text-muted-foreground">
                    El universo de simulación ha sido purgado y reconstruido.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-center">
                    Desde este lienzo en blanco, forjaremos de nuevo los santuarios del poder. El error ha sido contenido. La Forja es estable.
                </p>
            </CardContent>
            <CardContent>
                 <Link href="/" passHref>
                    <Button variant="outline" className="w-full"><ArrowLeft className="mr-2"/>Volver a la Realidad</Button>
                </Link>
            </CardContent>
        </Card>
    </div>
  );
}
