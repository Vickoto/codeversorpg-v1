
"use client";

import React, { useState } from "react";
import { BrainCircuit, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type SoulData = {
  id: string;
  name: string;
  description?: string;
  baseAttributes?: Record<string, number>;
  bonuses?: {
    flat?: Record<string, number>;
    percent?: Record<string, number>;
  };
};

type Props = {
  personaje: any;
  availableSouls: SoulData[];
  handleEquipSoul: (soulId: string) => void;
};

/**
 * Santuario del Espíritu — selector y vista de almas arquetípicas.
 * Muestra las almas disponibles, sus atributos base y bonos.
 */
export function SanctuarySoul({
  personaje,
  availableSouls,
  handleEquipSoul,
}: Props) {
  const [filter, setFilter] = useState("");

  // Alma actual equipada (si existe)
  const activeSoul = availableSouls.find(s => s.id === personaje.clase.toLowerCase());


  // Filtrado rápido
  const filteredSouls = availableSouls.filter((s) =>
    s.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BrainCircuit className="text-cyan-400" />
          <div>
            <div className="text-lg font-semibold">Santuario del Espíritu</div>
            <p className="text-sm text-muted-foreground">
              Aquí residen las almas arquetípicas. Cada una otorga un conjunto
              único de atributos base y afinidades.
            </p>
          </div>
        </div>
        <div>
          {activeSoul ? (
            <div className="text-sm text-muted-foreground">
              Alma actual:{" "}
              <span className="font-semibold text-primary">
                {activeSoul.name}
              </span>
            </div>
          ) : (
            <div className="text-sm text-muted-foreground">
              Sin alma vinculada
            </div>
          )}
        </div>
      </div>

      {/* Filtro de búsqueda */}
      <div className="flex items-center gap-2">
        <Label htmlFor="filter" className="text-xs text-muted-foreground">
          Buscar alma
        </Label>
        <Input
          id="filter"
          placeholder="Ej: Guerrero, Mago..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="w-48"
        />
      </div>

      {/* Lista de almas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSouls.map((soul) => {
          const isActive = activeSoul?.id === soul.id;
          return (
            <div
              key={soul.id}
              className={`border border-white/10 rounded-lg p-4 bg-black/20 space-y-3 ${
                isActive ? "ring-2 ring-cyan-500" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Star className="text-yellow-400" />
                  <div>
                    <div className="font-bold">{soul.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {soul.description}
                    </div>
                  </div>
                </div>
              </div>

              {/* Atributos base */}
              {soul.baseAttributes && (
                <div className="text-xs bg-black/30 p-2 rounded-md space-y-1">
                  {Object.entries(soul.baseAttributes).map(([k, v]) => (
                    <div
                      key={k}
                      className="flex justify-between text-muted-foreground"
                    >
                      <span>{k.toUpperCase()}</span>
                      <span className="text-white font-mono">{v}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Bonos */}
              {soul.bonuses && (
                <div className="text-xs bg-black/30 p-2 rounded-md">
                  <div className="text-muted-foreground mb-1 font-semibold">
                    Bonos
                  </div>
                  {soul.bonuses.flat && (
                    <div className="space-y-1">
                      {Object.entries(soul.bonuses.flat).map(([k, v]) => (
                        <div
                          key={k}
                          className="flex justify-between text-muted-foreground"
                        >
                          <span>{k.toUpperCase()}</span>
                          <span className="text-white font-mono">+{v}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {soul.bonuses.percent && (
                    <div className="space-y-1 mt-1">
                      {Object.entries(soul.bonuses.percent).map(([k, v]) => (
                        <div
                          key={k}
                          className="flex justify-between text-muted-foreground"
                        >
                          <span>{k.toUpperCase()}</span>
                          <span className="text-white font-mono">
                            +{v}%
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Botón de selección */}
              <div className="flex justify-end">
                <Button
                  size="sm"
                  variant={isActive ? "outline" : "default"}
                  onClick={() => handleEquipSoul(soul as any)}
                  disabled={isActive}
                >
                  {isActive ? "Activa" : "Vincular"}
                </Button>
              </div>
            </div>
          );
        })}

        {filteredSouls.length === 0 && (
          <div className="col-span-full text-sm text-muted-foreground text-center">
            No hay almas que coincidan con el filtro.
          </div>
        )}
      </div>
    </div>
  );
}
