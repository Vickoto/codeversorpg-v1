"use client";
import React from "react";

interface Skill {
  id: string;
  name: string;
  emoji: string;
  onClick: () => void;
}

interface SkillsWindowProps {
  visible: boolean;
  characterName: string;
  skills: Skill[];
  onClose: () => void;
}

export default function SkillsWindow({ visible, characterName, skills, onClose }: SkillsWindowProps) {
  if (!visible) return null;
  return (
    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-40">
      <div className="bg-gray-900/90 border border-emerald-400 p-6 rounded-2xl shadow-2xl w-80 max-h-[70vh] overflow-y-auto">
        <h2 className="text-xl mb-4 text-emerald-300 font-bold text-center">
          {characterName} — Habilidades
        </h2>
        <div className="flex flex-col gap-2">
          {skills.map(skill => (
            <button
              key={skill.id}
              onClick={skill.onClick}
              className="bg-emerald-700/40 hover:bg-emerald-600/60 text-white rounded-lg py-2 px-3 flex justify-between transition"
            >
              <span>{skill.emoji}</span>
              <span>{skill.name}</span>
            </button>
          ))}
        </div>
        <button
          onClick={onClose}
          className="mt-4 w-full bg-red-700 hover:bg-red-600 rounded-lg py-2 transition"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}
