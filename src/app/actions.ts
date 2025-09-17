
'use server';

import { generateChallangeMood } from '@/ai/flows/generate-challange-mood';
import { generateImage } from '@/ai/flows/generate-image-flow';
import type { GenerateChallangeMoodInput } from '@/ai/schemas';
import type { GenerateImageInput } from '@/ai/schemas';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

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

const s3Client = new S3Client({
  region: 'auto',
  endpoint: process.env.R2_ENDPOINT!,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
});

export async function uploadFile({ file, fileType, userId, fileName }: { file: string; fileType: string; userId: string, fileName: 'avatar.png' | 'banner.png' }): Promise<{ success: boolean; data?: { url: string }, error?: string }> {
  try {
    const fileBuffer = Buffer.from(file.split(';base64,').pop()!, 'base64');
    const key = `users/${userId}/${fileName}`;
    
    await s3Client.send(
        new PutObjectCommand({
            Bucket: process.env.R2_BUCKET_NAME,
            Key: key,
            Body: fileBuffer,
            ContentType: fileType,
        })
    );

    // Construct the public URL correctly
    const publicUrl = `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${key}?timestamp=${new Date().getTime()}`;
    return { success: true, data: { url: publicUrl } };
  } catch (error) {
    console.error('Error uploading file:', error);
    return { success: false, error: 'Failed to upload file.' };
  }
}
