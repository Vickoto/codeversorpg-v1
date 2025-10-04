/**
 * @fileoverview El Espejo de los Glifos.
 * Un componente de presentación puro, forjado para renderizar cualquier
 * lista de bonificaciones de habilidades pasivas.
 */
import React from 'react';
import type { Bonus } from '@/lib/types';
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';

export const PassiveBonusList: React.FC<{ bonuses: Bonus[] | null }> = ({ bonuses }) => {
  if (!bonuses || bonuses.length === 0) return null;

  return (
    <div className="flex justify-center items-start gap-4 flex-wrap">
      {bonuses.map((bonus, idx) => (
        <TooltipProvider key={`${bonus.stat}-${idx}`}>
          <Tooltip>
            <TooltipTrigger>
              <div className="flex flex-col items-center gap-1">
                <div className="text-primary">{bonus.icon}</div>
                <span className='text-sm font-bold text-cyan-300'>{bonus.value}</span>
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <p className="capitalize">{bonus.stat}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      ))}
    </div>
  );
};
