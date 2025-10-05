"use client";

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Personaje } from '@/lib/types';

export function SanctuarySoul({ personaje, updatePersonajeState }: { personaje: Personaje, updatePersonajeState: Function }) {

  return (
    <Card className="bg-black/30 border-white/10">
      <CardHeader>
        <CardTitle className="text-2xl text-glow-primary">Santuario del Alma</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">Aquí podrás cambiar el Alma que posee el Maniquí. (Funcionalidad pendiente)</p>
      </CardContent>
    </Card>
  );
}
