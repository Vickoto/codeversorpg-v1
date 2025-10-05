
'use client';
import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function AttributesPanel({ data }: { data: any }) {
  if (!data) {
    return <div className="p-4 text-red-500">Error: datos de atributos no disponibles.</div>;
  }

  return (
    <Card className="bg-zinc-800/50">
      <CardHeader>
        <CardTitle>Atributos</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {Object.entries(data).map(([key, value]) => (
          <div key={key} className="flex justify-between">
            <span className="capitalize">{key}</span>
            <span>{String(value)}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
