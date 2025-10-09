/**
 * @fileOverview Flujo de Genkit para generar una imagen basada en un prompt.
 */
'use server';

import { generate } from 'genkit/ai';
import { defineFlow } from 'genkit/flow';
import { z } from 'zod';
import { googleAI } from '@genkit-ai/googleai';

export const GenerateImageInputSchema = z.object({
  prompt: z.string().describe('La descripción detallada de la imagen a generar.'),
});

export const GenerateImageOutputSchema = z.object({
  imageUrl: z.string().describe('La URL de la imagen generada, en formato data URI (base64).'),
});

export const GENERATE_IMAGE_FLOW_NAME = 'generateImage';

export const generateImageFlow = defineFlow(
    {
        name: GENERATE_IMAGE_FLOW_NAME,
        inputSchema: GenerateImageInputSchema,
        outputSchema: GenerateImageOutputSchema,
    },
    async (input) => {
        const response = await generate({
            model: googleAI('gemini-pro-vision'),
            prompt: `Genera una imagen que coincida con la siguiente descripción: "${input.prompt}". Estilo: pixel art, fantasía oscura, cinemático.`,
            output: { format: 'media' },
        });

        const media = response.output();
        if (!media) {
            throw new Error("No se pudo generar la imagen.");
        }

        return { imageUrl: media.url };
    }
);
