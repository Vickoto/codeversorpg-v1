/**
 * @fileOverview This file contains all Zod schemas and TypeScript types for Genkit flows.
 * This separation is necessary to avoid "use server" constraint violations in Next.js.
 */

import { z } from 'zod';

// Schemas for generate-challange-mood.ts
export const GenerateChallangeMoodInputSchema = z.object({
  difficulty: z
    .string()
    .describe("The difficulty level of the encounter (e.g., 'easy', 'medium', 'hard')."),
  currentLevel: z.number().describe('The current level of the player character.'),
  areaType: z
    .string()
    .describe(
      'The type of area the encounter is taking place in (e.g., forest, dungeon, city).'
    ),
});
export type GenerateChallangeMoodInput = z.infer<typeof GenerateChallangeMoodInputSchema>;

export const GenerateChallangeMoodOutputSchema = z.object({
  enemyType: z.string().describe('The type of enemy encountered.'),
  enemyMood: z.string().describe('The mood of the enemy (e.g., bloodthirsty, afraid).'),
  specialCharacteristics: z
    .array(z.string())
    .describe('A list of special characteristics the enemy possesses.'),
  suggestedStrategy: z.string().describe('A strategy to defeat the enemy'),
});
export type GenerateChallangeMoodOutput = z.infer<typeof GenerateChallangeMoodOutputSchema>;


// Schemas for generate-image-flow.ts
export const GenerateImageInputSchema = z.object({
  prompt: z.string().describe('A text description of the image to generate.'),
});
export type GenerateImageInput = z.infer<typeof GenerateImageInputSchema>;

export const GenerateImageOutputSchema = z.object({
    imageUrl: z.string().describe('The data URI of the generated image.'),
});
export type GenerateImageOutput = z.infer<typeof GenerateImageOutputSchema>;
