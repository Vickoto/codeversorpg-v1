
import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Personaje } from '@/lib/types';

export function StatusEffectsViewer({ personaje }: { personaje: Personaje }) {
  const efectos = (personaje as any).efectos || [];

  return (
    <Card className="bg-black/30 border-white/10">
      <CardHeader>
        <CardTitle className="text-2xl text-glow-primary">Efectos Activos (DoTs / HoTs)</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-96 pr-4">
          {efectos.length === 0 && <p className="text-muted-foreground">No hay efectos activos en este momento.</p>}
          {efectos.map((efecto: any) => (
            <div key={efecto.id} className="border-b border-white/10 py-2">
              <div className="flex justify-between">
                <h3 className="font-bold">{efecto.nombre}</h3>
                <Badge variant={efecto.tipo === 'DoT' ? 'destructive' : 'default'}>{efecto.tipo}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">{efecto.descripcion}</p>
              <p className="text-xs italic text-blue-300 mt-1">
                Duración: {efecto.duracion}s — Fuente: {efecto.origen}
              </p>
            </div>
          ))}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
