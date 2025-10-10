/**
 * @fileOverview Maniquí de Enemigo.
 * Proporciona un adversario de prueba para la simulación.
 */
import type { Character } from "../types";

export const MOCK_ENEMY: Character = { 
    id: "monster", 
    emoji: "👹", 
    name: "Bestia", 
    role: "Enemigo", 
    hp: 150, 
    maxHp: 150, 
    levelLife: 1, 
    levelJob: 5, 
    skills: [] 
};
