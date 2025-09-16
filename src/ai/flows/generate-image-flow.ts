
'use server';
/**
 * @fileOverview An AI flow to generate images from a text prompt.
 *
 * - generateImage - A function that handles image generation.
 */

import { ai } from '@/ai/genkit';
import { 
    GenerateImageInputSchema, 
    GenerateImageOutputSchema, 
    type GenerateImageInput, 
    type GenerateImageOutput 
} from '@/ai/schemas';


export async function generateImage(input: GenerateImageInput): Promise<GenerateImageOutput> {
    return generateImageFlow(input);
}


const generateImageFlow = ai.defineFlow(
  {
    name: 'generateImageFlow',
    inputSchema: GenerateImageInputSchema,
    outputSchema: GenerateImageOutputSchema,
  },
  async (input) => {
    const { media } = await ai.generate({
        model: 'googleai/imagen-4.0-fast-generate-001',
        prompt: `pixel art style, ${input.prompt}`,
    });

    const imageUrl = media.url;
    if(!imageUrl) throw new Error('Image generation failed.');
    
    return { imageUrl };
  }
);
