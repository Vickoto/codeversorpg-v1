'use server';

import { generateChallangeMood, type GenerateChallangeMoodInput } from '@/ai/flows/generate-challange-mood';

export async function generateEncounter(input: GenerateChallangeMoodInput) {
  try {
    const result = await generateChallangeMood(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error generating encounter:', error);
    return { success: false, error: 'Failed to generate encounter. The AI might be offline.' };
  }
}
