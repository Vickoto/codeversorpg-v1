'use client';

import React, { useState, useRef, useEffect } from 'react';
import TrainingDashboard from '@/components/training-dashboard';
import { useCharacterLogic } from '@/hooks/useCharacterLogic';
import { useInventoryLogic } from '@/hooks/useInventoryLogic';
import { useSkillLogic } from '@/hooks/useSkillLogic';
import { Button } from '@/components/ui/button';
import { useForgeDiagnostics } from '@/hooks/useForgeDiagnostics';

class ErrorBoundary extends React.Component<{ children: any }, { error: any }> {
  constructor(props: any) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error: any) {
    return { error };
  }
  componentDidCatch(error: any, info: any) {
    console.error('ErrorBoundary caught:', error, info);
  }
  render() {
    if (this.state.error) {
      return (
        <div className="p-4 bg-red-900 text-white rounded">
          <h2>Error capturado al montar el componente</h2>
          <pre style={{ whiteSpace: 'pre-wrap' }}>{String(this.state.error)}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

function CharacterHookTester() {
  const renderRef = useRef(0);
  renderRef.current++;
  const { personaje, isLoading } = useCharacterLogic();

  useEffect(() => {
    console.log(
      `[CharacterHookTester] useEffect render#`,
      renderRef.current,
      { isLoading, clase: personaje?.clase }
    );
  });

  return (
    <div className="p-3 border rounded bg-black/20">
      <h3>CharacterHookTester</h3>
      <p>Renders: {renderRef.current}</p>
      <p>isLoading: {String(isLoading)}</p>
      <pre style={{ maxHeight: 200, overflow: 'auto' }}>
        {JSON.stringify(
          personaje
            ? { clase: personaje.clase, nivel: personaje.nivel, job: personaje.job }
            : null,
          null,
          2
        )}
      </pre>
    </div>
  );
}

function InventoryHookTester() {
  const renderRef = useRef(0);
  renderRef.current++;
  const fakeUpdate = () => console.log('[InventoryHookTester] fakeUpdate called');
  const { handleEquipItem, handleUnequipItem, handleCheatGiveSet } =
    useInventoryLogic(fakeUpdate as any);

  useEffect(() => {
    console.log('[InventoryHookTester] useEffect render#', renderRef.current);
  });

  return (
    <div className="p-3 border rounded bg-black/20">
      <h3>InventoryHookTester</h3>
      <p>Renders: {renderRef.current}</p>
      <p>Handlers activos: {String(Boolean(handleEquipItem))}</p>
      <div className="flex gap-2 mt-2">
        <Button onClick={() => console.log('Ejecutar handleEquipItem (sim)')}>
          Probar equip
        </Button>
      </div>
    </div>
  );
}

function SkillHookTester() {
  const renderRef = useRef(0);
  renderRef.current++;
  const fakeUpdate = () => console.log('[SkillHookTester] fakeUpdate called');
  const { handleLearnSkill } = useSkillLogic(fakeUpdate as any);

  useEffect(() => {
    console.log('[SkillHookTester] useEffect render#', renderRef.current);
  });

  return (
    <div className="p-3 border rounded bg-black/20">
      <h3>SkillHookTester</h3>
      <p>Renders: {renderRef.current}</p>
      <p>handleLearnSkill: {String(Boolean(handleLearnSkill))}</p>
    </div>
  );
}

export default function TrainingDiagnostic() {
  useForgeDiagnostics();
  const [phase, setPhase] = useState(0);
  const renderCounter = useRef(0);
  renderCounter.current++;
  useEffect(() => {
    console.log('[TrainingDiagnostic] render#', renderCounter.current, 'phase=', phase);
  });

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Diagnóstico - TrainingDashboard</h1>
      <p>
        Fases: 0 = mínima, 1 = character hook, 2 = inventory hook, 3 = skill hook, 4 =
        dashboard completo
      </p>

      <div className="flex gap-2">
        <Button onClick={() => setPhase(0)}>Fase 0</Button>
        <Button onClick={() => setPhase(1)}>Fase 1</Button>
        <Button onClick={() => setPhase(2)}>Fase 2</Button>
        <Button onClick={() => setPhase(3)}>Fase 3</Button>
        <Button onClick={() => setPhase(4)}>Fase 4</Button>
      </div>

      <div className="mt-4 space-y-4">
        {phase === 0 && (
          <div className="p-3 border rounded bg-black/10">
            <h3>Fase 0 — UI mínima</h3>
            <p>No se montan hooks; solo prueba de entorno.</p>
          </div>
        )}
        {phase === 1 && <CharacterHookTester />}
        {phase === 2 && <InventoryHookTester />}
        {phase === 3 && <SkillHookTester />}
        {phase === 4 && (
          <ErrorBoundary>
            <div className="p-3 border rounded bg-black/10">
              <h3>Fase 4 — TrainingDashboard (real)</h3>
              <TrainingDashboard />
            </div>
          </ErrorBoundary>
        )}
      </div>
    </div>
  );
}
