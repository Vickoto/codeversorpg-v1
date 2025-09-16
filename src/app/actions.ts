
'use server';

import { generateChallangeMood } from '@/ai/flows/generate-challange-mood';
import { generateImage } from '@/ai/flows/generate-image-flow';
import type { GenerateChallangeMoodInput } from '@/ai/schemas';
import type { GenerateImageInput } from '@/ai/schemas';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { randomUUID } from 'crypto';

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
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
});

export async function uploadFile({ file, fileType }: { file: string, fileType: string }): Promise<{ success: boolean; data?: { url: string }, error?: string }> {
  try {
    const fileBuffer = Buffer.from(file.split(';base64,').pop()!, 'base64');
    const fileName = randomUUID();
    
    await s3Client.send(
        new PutObjectCommand({
            Bucket: process.env.R2_BUCKET_NAME,
            Key: fileName,
            Body: fileBuffer,
            ContentType: fileType,
        })
    );

    const publicUrl = `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${fileName}`;
    return { success: true, data: { url: publicUrl } };
  } catch (error) {
    console.error('Error uploading file:', error);
    return { success: false, error: 'Failed to upload file.' };
  }
}
