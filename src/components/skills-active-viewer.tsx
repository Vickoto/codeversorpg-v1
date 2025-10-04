
import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Personaje, Habilidad } from '@/lib/types';
import { ALL_SKILLS_MAP } from '@/lib/data/test/skills';

export function ActiveSkillsViewer({ personaje }: { personaje: Personaje }) {
  const skills = personaje.habilidadesAprendidas?.filter((h: any) => {
    const skillDef = ALL_SKILLS_MAP[h.habilidadId];
    return skillDef && skillDef.tipo !== 'Pasiva';
  }) || [];

  return (
    <Card className="bg-black/30 border-white/10">
      <CardHeader>
        <CardTitle className="text-2xl text-glow-primary">Habilidades Activas Aprendidas</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-96 pr-4">
          {skills.length === 0 && <p className="text-muted-foreground">Aún no se han aprendido habilidades activas.</p>}
          {skills.map((skill: any) => {
            const skillDef = ALL_SKILLS_MAP[skill.habilidadId];
            if (!skillDef) return null;

            return (
                <div key={skill.habilidadId} className="border-b border-white/10 py-2">
                <div className="flex justify-between">
                    <h3 className="font-bold">{skillDef.nombre}</h3>
                    <Badge variant={'default'}>
                    Nivel {skill.nivelMaestria}
                    </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{skillDef.descripcion}</p>
                </div>
            )
          })}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
