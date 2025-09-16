
'use server';

import { generateChallangeMood } from '@/ai/flows/generate-challange-mood';
import { generateImage } from '@/ai/flows/generate-image-flow';
import type { GenerateChallangeMoodInput } from '@/ai/schemas';
import type { GenerateImageInput } from '@/ai/schemas';

export async function generateEncounter(input: GenerateChallangeMoodInput) {
  try {
    const result = await generateChallangeMood(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error generating encounter:', error);
    return { success: false, error: 'Failed to generate encounter. The AI might be offline.' };
  }
}

export async function generateImageAction(input: GenerateImageInput) {
  try {
    const result = await generateImage(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error generating image:', error);
    return { success: false, error: 'Failed to generate image. The AI might be offline.' };
  }
}
