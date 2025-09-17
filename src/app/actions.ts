
'use server';

import { generateChallangeMood } from '@/ai/flows/generate-challange-mood';
import { generateImage } from '@/ai/flows/generate-image-flow';
import type { GenerateChallangeMoodInput } from '@/ai/schemas';
import type { GenerateImageInput } from '@/ai/schemas';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

export async function generateEncounter(input: GenerateChallangeMoodInput) {
  try {
    const result = await generateChallangeMood(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error generating encounter:', error);
    return { success: false, error: 'Failed to generate encounter. The AI might be offline or timed out.' };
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

const s3Client = new S3Client({
  region: 'auto',
  endpoint: process.env.R2_ENDPOINT!,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
});

export async function getSignedUploadUrl({ fileType, userId, fileName }: { fileType: string; userId: string, fileName: 'avatar.png' | 'banner.png' }): Promise<{ success: boolean; data?: { uploadUrl: string, publicUrl: string }, error?: string }> {
  try {
    const key = `users/${userId}/${fileName}`;
    
    const command = new PutObjectCommand({
        Bucket: process.env.R2_BUCKET_NAME,
        Key: key,
        ContentType: fileType,
    });
    
    const uploadUrl = await getSignedUrl(s3Client, command, { expiresIn: 60 }); // URL válida por 60 segundos

    const publicUrl = `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${key}?timestamp=${new Date().getTime()}`;
    
    return { success: true, data: { uploadUrl, publicUrl } };
  } catch (error) {
    console.error('Error getting signed URL:', error);
    return { success: false, error: 'Failed to get signed URL.' };
  }
}
