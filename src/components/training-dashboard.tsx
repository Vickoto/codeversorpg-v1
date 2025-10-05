
"use client";

import React, { useState } from "react";

// Estas importaciones ya no son necesarias, se purgan.
// import AttributesPanel from "./attributes-panel";
// import CombatStatsPanel from "./combat-stats-panel";
// import CharacterStatsPanel from "./character-stats-panel";
// import DerivedStatsViewer from "./derived-stats-viewer";
import ActiveSkillsViewer from "./skills-active-viewer";
import PassiveSkillsViewer from "./skills-passive-viewer";
import StatusEffectsViewer from "./status-effects-viewer";
import { SanctuarySoul } from "./sanctuaries/SanctuarySoul";
import { SkillAcademy } from "./sanctuaries/SkillAcademy";

export default function TrainingDashboard() {
  const [activeTab, setActiveTab] = useState("stats");

  return (
    <div className="p-4 space-y-4">
      {/* 🔘 Selector de pestañas */}
      <div className="flex space-x-2">
        {["stats", "skills", "soul", "academy"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl transition-colors duration-200 ${
              activeTab === tab
                ? "bg-blue-500 text-white shadow-md"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            {tab.toUpperCase()}
          </button>
        ))}
      </div>

      {/* 🧭 Panel dinámico */}
      <div className="p-4 rounded-2xl bg-gray-900 shadow-xl border border-gray-800">
        {activeTab === "stats" && (
          <div className="grid md:grid-cols-3 gap-4">
            {/* Se reemplazan los componentes rotos por placeholders mientras se reconstruye */}
            <div className="p-4 bg-gray-800 rounded-lg">Stats Placeholder 1</div>
            <div className="p-4 bg-gray-800 rounded-lg">Stats Placeholder 2</div>
            <div className="p-4 bg-gray-800 rounded-lg">Stats Placeholder 3</div>
          </div>
        )}

        {activeTab === "skills" && (
          <div className="grid md:grid-cols-2 gap-4">
            <ActiveSkillsViewer />
            <PassiveSkillsViewer />
            <StatusEffectsViewer />
          </div>
        )}

        {activeTab === "soul" && <SanctuarySoul />}

        {activeTab === "academy" && <SkillAcademy />}
      </div>
    </div>
  );
}
