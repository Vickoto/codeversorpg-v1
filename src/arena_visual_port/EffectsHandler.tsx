/**
 * @fileOverview El Sello Flotante.
 * Gestiona y renderiza los efectos visuales de daño, curación, etc.
 */
'use client';

import React from 'react';
import FloatingNumber from './FloatingNumber';
import type { Effect } from './types';

const EffectsHandler = ({ effects }: { effects: Effect[] }) => {
  return (
    <div className="floating-layer pointer-events-none absolute inset-0 z-50">
      {effects.map(effect => <FloatingNumber key={effect.id} effect={effect} />)}
    </div>
  );
};

export default EffectsHandler;
