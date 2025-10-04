
import React from "react";
import type { Personaje } from "@/lib/types";
import { Button } from "@/components/ui/button";

export default function AttributesPanel({ character, onUpdate }: { character: Personaje; onUpdate: (p:any)=>void }) {
  const inc = (attr: string) => {
    const next = { ...character, atributos: { ...character.atributos, [attr]: (character.atributos as any)[attr] + 1 } };
    onUpdate(next);
  };
  return (
    <div className="bg-black/20 p-3 rounded">
      <h4 className="font-bold">Atributos</h4>
      <div className="grid grid-cols-2 gap-2 mt-2">
        {Object.entries(character.atributos).map(([k,v]) => (
          (typeof v === 'number') &&
          <div key={k} className="flex justify-between items-center">
            <div>{k.toUpperCase()} : <strong>{v}</strong></div>
            <Button onClick={() => inc(k)} size="sm">+1</Button>
          </div>
        ))}
      </div>
    </div>
  );
}
