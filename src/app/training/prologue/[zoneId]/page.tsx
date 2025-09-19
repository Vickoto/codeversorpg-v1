'use client';

import { TrainingDashboard } from '@/components/training-dashboard';
import { useParams } from 'next/navigation';
import { ALL_PROLOGUE_ZONES } from '@/lib/data/zones/prologue';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ZoneAdventurePage() {
  const params = useParams();
  const zoneId = params.zoneId as string;
  
  const activeZone = ALL_PROLOGUE_ZONES.find(z => z.id === zoneId);

  if (!activeZone) {
    return (
        <div className="flex items-center justify-center h-full">
            <Card className="bg-black/30 backdrop-blur-sm border-destructive">
                <CardHeader>
                    <CardTitle>Error: Zona Desconocida</CardTitle>
                    <CardDescription>La zona de aventura que buscas no existe en este capítulo.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Link href="/prologue">
                        <Button variant="outline">Volver al Hub del Prólogo</Button>
                    </Link>
                </CardContent>
            </Card>
        </div>
    );
  }

  return <TrainingDashboard view="travel" activeZone={activeZone} />;
}
