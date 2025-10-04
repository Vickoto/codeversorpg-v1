
/**
 * @file SanctuarySoul.tsx
 * @description Santuario del Espíritu: gestión y equipamiento de almas.
 */

'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BrainCircuit, Sparkles, Shield, ScrollText } from 'lucide-react';
import type { Personaje, CharacterSoul } from '@/lib/types';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

type SanctuarySoulProps = {
  personaje: Personaje;
  availableSouls: CharacterSoul[];
  handleEquipSoul: (soul: CharacterSoul) => void;
};

export const SanctuarySoul: React.FC<SanctuarySoulProps> = ({ personaje, availableSouls, handleEquipSoul }) => {
  const equippedSoulId = personaje.clase.toLowerCase();
  const equippedSoul = availableSouls.find(s => s.id === equippedSoulId);

  return (
    <TooltipProvider>
      <Card className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl font-semibold text-glow-primary">
            <BrainCircuit className="text-purple-400" /> Santuario del Espíritu
          </CardTitle>
          <CardDescription>Gestiona y equipa las almas de tu campeón.</CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* ─── ALMA ACTUAL ─────────────────────────────── */}
          {equippedSoul ? (
            <div className="border border-purple-400/40 bg-purple-900/20 p-3 rounded-lg">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-lg text-purple-300 flex items-center gap-2">
                    <Sparkles className="text-purple-400" /> {equippedSoul.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{equippedSoul.description}</p>
                </div>
                <span className="text-xs text-purple-300 italic">Job Nivel {personaje.job.nivelJob}</span>
              </div>

              {/* Leyes del Alma */}
              {equippedSoul.laws && equippedSoul.laws.length > 0 && (
                <div className="mt-3 bg-black/30 rounded-md p-2">
                  <h4 className="text-xs uppercase font-semibold text-purple-200 mb-2 flex items-center gap-1">
                    <ScrollText className="size-3" /> Leyes de esta Alma
                  </h4>
                  <ul className="space-y-1 text-xs">
                    {equippedSoul.laws.map((law, idx) => (
                      <li key={idx} className="text-purple-300/80">• {law.description}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-6 border border-dashed border-purple-400/30 rounded-lg">
              <p className="text-purple-300">Ningún alma está actualmente equipada.</p>
            </div>
          )}

          {/* ─── LISTA DE ALMAS DISPONIBLES ───────────────────── */}
          <div>
            <h4 className="text-sm font-semibold text-muted-foreground mb-2 flex items-center gap-2">
              <Shield className="size-4 text-purple-400" /> Almas en tu inventario espiritual
            </h4>

            <ScrollArea className="h-64 pr-2">
              <div className="space-y-2">
                {availableSouls.map((soul) => {
                  const isEquipped = equippedSoul?.id === soul.id;
                  return (
                    <div
                      key={soul.id}
                      className={`flex justify-between items-center border rounded-md px-3 py-2 transition ${
                        isEquipped
                          ? 'border-purple-400 bg-purple-900/30'
                          : 'border-white/10 hover:bg-purple-900/10'
                      }`}
                    >
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="flex flex-col">
                            <span className="font-bold text-purple-200">{soul.name}</span>
                            <span className="text-xs text-muted-foreground line-clamp-1">{soul.description}</span>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs">
                          <p className="font-bold">{soul.name}</p>
                          <p className="text-xs text-muted-foreground">{soul.description}</p>
                          {soul.laws && (
                            <div className="mt-2">
                              <h5 className="text-xs font-semibold">Leyes:</h5>
                              <ul className="text-xs list-disc list-inside text-purple-300">
                                {soul.laws.map((l, i) => <li key={i}>{l.description}</li>)}
                              </ul>
                            </div>
                          )}
                        </TooltipContent>
                      </Tooltip>

                      <Button
                        size="sm"
                        variant={isEquipped ? 'secondary' : 'outline'}
                        onClick={() => handleEquipSoul(soul as any)}
                        disabled={isEquipped}
                      >
                        {isEquipped ? 'Equipada' : 'Equipar'}
                      </Button>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </div>
        </CardContent>
      </Card>
    </TooltipProvider>
  );
};
