/**
 * @fileOverview Flujo de Genkit para generar el ambiente de un desafío.
 */
'use server';

import { generate } from 'genkit/ai';
import { defineFlow } from 'genkit/flow';
import { z } from 'zod';
import { googleAI } from '@genkit-ai/googleai';

export const GenerateChallangeMoodInputSchema = z.object({
    difficulty: z.string().describe('La dificultad del desafío (ej. "fácil", "brutal")'),
    currentLevel: z.number().describe('El nivel actual del jugador'),
    areaType: z.string().describe('El tipo de área donde ocurre el desafío (ej. "bosque oscuro", "cueva de cristal")'),
});

export const GenerateChallangeMoodOutputSchema = z.object({
    monster: z.object({
        name: z.string().describe('El nombre de la criatura principal del desafío.'),
        description: z.string().describe('Una descripción de 1 o 2 frases sobre la apariencia y el comportamiento de la criatura.'),
        mood: z.string().describe('El "mood" o la sensación que transmite el monstruo (ej. "amenazante", "caótico", "majestuoso").'),
    }),
    environment: z.object({
        description: z.string().describe('Una descripción de 1 o 2 frases sobre el ambiente del campo de batalla.'),
        mood: z.string().describe('El "mood" o la sensación general del entorno.'),
    }),
    challenge: z.object({
        title: z.string().describe('Un título épico y evocador para este desafío o encuentro.'),
        description: z.string().describe('Una descripción de 1 o 2 frases que establece la escena y el objetivo inmediato.'),
        finalObjective: z.string().describe('Una frase corta que describe el objetivo final del encuentro.'),
    }),
});

export const GENERATE_CHALLENGE_MOOD_FLOW_NAME = 'generateChallengeMood';

export const generateChallengeMood = defineFlow(
    {
        name: GENERATE_CHALLENGE_MOOD_FLOW_NAME,
        inputSchema: GenerateChallangeMoodInputSchema,
        outputSchema: GenerateChallangeMoodOutputSchema,
    },
    async (input) => {
        const prompt = `
        Eres un Dungeon Master de un RPG de fantasía oscura y épica llamado "Codeverso".
        Tu tarea es generar la atmósfera para un encuentro de combate.
        Basado en los siguientes parámetros, crea una criatura, describe el entorno y define un desafío narrativo.

        Parámetros:
        - Dificultad: ${input.difficulty}
        - Nivel del Jugador: ${input.currentLevel}
        - Tipo de Zona: ${input.areaType}

        Instrucciones:
        1.  **Monstruo:** Inventa una criatura que encaje temáticamente con los parámetros. Dale un nombre, una descripción visual y de comportamiento, y define su "mood".
        2.  **Entorno:** Describe la escena de batalla, el campo de juego. ¿Cómo se ve? ¿Qué sensaciones transmite?
        3.  **Desafío:** Crea un título épico para el encuentro y una breve descripción que ponga al jugador en situación, junto con un objetivo claro.

        Responde únicamente con el formato JSON especificado.
      `;

        const llmResponse = await generate({
            model: googleAI('gemini-1.5-flash-latest'),
            prompt: prompt,
            output: {
                schema: GenerateChallangeMoodOutputSchema,
            },
        });

        return llmResponse.output()!;
    }
);
