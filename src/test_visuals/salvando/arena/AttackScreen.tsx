/**
 * @fileOverview La Consola de Mando del Jugador.
 * Muestra las acciones disponibles (atacar, habilidades, objetos, huir).
 */
'use client';

import React from 'react';
import SkillsWindow from './SkillsWindow';
import type { Character } from './types';

const AttackScreen = ({
  activeHero,
  actionView,
  onAttack,
  onShowSkills,
  onShowItems,
  onRunAway,
  onSkillSelect,
  onBackToMain,
}: {
  activeHero: Character | null;
  actionView: 'main' | 'skills' | 'items';
  onAttack: () => void;
  onShowSkills: () => void;
  onShowItems: () => void;
  onRunAway: () => void;
  onSkillSelect: (skillId: string) => void;
  onBackToMain: () => void;
}) => {
  const isHeroTurn = !!activeHero;

  return (
    <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-full max-w-lg">
      {actionView === 'main' && (
        <div className="flex flex-wrap justify-around bg-slate-800/80 backdrop-blur-sm p-3 rounded-lg gap-2 border border-slate-700">
          <button onClick={onAttack} disabled={!isHeroTurn} className="flex-1 px-4 py-2 bg-red-600/80 hover:bg-red-500 rounded-md disabled:bg-gray-600/50 disabled:cursor-not-allowed">Atacar</button>
          <button onClick={onShowSkills} disabled={!isHeroTurn} className="flex-1 px-4 py-2 bg-blue-600/80 hover:bg-blue-500 rounded-md disabled:bg-gray-600/50 disabled:cursor-not-allowed">Habilidades</button>
          <button onClick={onShowItems} disabled={!isHeroTurn} className="flex-1 px-4 py-2 bg-green-600/80 hover:bg-green-500 rounded-md disabled:bg-gray-600/50 disabled:cursor-not-allowed">Objetos</button>
          <button onClick={onRunAway} disabled={!isHeroTurn} className="flex-1 px-4 py-2 bg-gray-600/80 hover:bg-gray-500 rounded-md disabled:bg-gray-600/50 disabled:cursor-not-allowed">Huir</button>
        </div>
      )}
      {actionView === 'skills' && activeHero && (
        <SkillsWindow
          visible={true}
          characterName={activeHero.name}
          skills={activeHero.skills}
          onClose={onBackToMain}
          onSkillSelect={(skill) => onSkillSelect(skill.id)}
        />
      )}
    </div>
  );
};

export default AttackScreen;
