/**
 * @fileOverview Maniquí de Héroe.
 * Proporciona un personaje de prueba para la simulación.
 */
import type { Character } from "../types";

export const MOCK_HERO: Character = { 
    id: "mage", 
    emoji: "🧙‍♂️", 
    name: "Mago", 
    role: "Hechicero", 
    hp: 100, 
    maxHp: 100, 
    mp: 80, 
    maxMp: 80, 
    levelLife: 1, 
    levelJob: 10, 
    skills: [
        { id: "fireball", name: "Bola de Fuego", emoji: "🔥", damage: 120, cost: 20 },
        { id: "heal", name: "Curar", emoji: "💚", heal: 60, cost: 15 },
    ] 
};
