import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { BarChart3 } from 'lucide-react';
import { Personaje, RecalculatedStats } from '@/lib/types';

export function DerivedStatsViewer({ breakdown, personaje, totalAttributes }: { breakdown: RecalculatedStats['breakdown'], personaje: Personaje, totalAttributes: any }) {
  if (!breakdown) {
    return <p>Calculando...</p>;
  }
  return (
    <Card className="bg-secondary/30">
        <CardHeader>
            <CardTitle className="flex items-center gap-2"><BarChart3 />Estadísticas Derivadas</CardTitle>
            <CardDescription>El poder real del Maniquí, desglosado.</CardDescription>
        </CardHeader>
        <CardContent>
            {Object.keys(breakdown).map(key => {
                const stat = breakdown[key as keyof typeof breakdown];
                if (!stat || stat.total === 0) return null;
                return (
                    <div key={key} className="text-xs mb-2">
                        <span className="font-bold capitalize">{key}: </span>
                        <span className="font-mono text-primary">{stat.total}</span>
                        <span className="text-muted-foreground"> (Base: {stat.base}, Equipo: {stat.equipo}, Pasivas: {stat.pasivas.flats}+{stat.pasivas.percents}%, Nivel: {stat.bonoNivel})</span>
                    </div>
                )
            })}
        </CardContent>
    </Card>
  );
}
