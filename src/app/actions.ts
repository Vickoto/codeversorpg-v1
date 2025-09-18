
'use server';

import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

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
