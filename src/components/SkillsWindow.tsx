"use client";
import React from "react";

// The Skill type should be imported from types, but defined here for portability
interface Skill {
  id: string;
  name: string;
  emoji: string;
  damage?: number;
  heal?: number;
  cost?: number;
  target: 'enemy' | 'ally';
}

interface SkillsWindowProps {
  visible: boolean;
  characterName: string;
  skills: Skill[];
  onClose: () => void;
  onSkillSelect: (skill: Skill) => void;
}

export default function SkillsWindow({ visible, characterName, skills, onClose, onSkillSelect }: SkillsWindowProps) {
  if (!visible) return null;
  return (
    <div className="bg-gray-900/90 border border-emerald-400 p-6 rounded-2xl shadow-2xl w-full max-h-[70vh] overflow-y-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl text-emerald-300 font-bold">
          {characterName} — Habilidades
        </h2>
        <button onClick={onClose} className="text-red-400 hover:text-red-300">← Volver</button>
      </div>
      <div className="flex flex-col gap-2">
        {skills.map(skill => (
          <button
            key={skill.id}
            onClick={() => onSkillSelect(skill)}
            className="bg-emerald-700/40 hover:bg-emerald-600/60 text-white rounded-lg p-3 flex justify-between items-center transition text-left"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{skill.emoji}</span>
              <div>
                <p className="font-semibold">{skill.name}</p>
                <p className="text-xs text-gray-300">
                  {skill.damage ? `Daña ${skill.damage}` : `Cura ${skill.heal}`} | Coste: {skill.cost}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
